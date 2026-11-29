import { itemsOf, numberOf, resolveSelection, stepSelection, tabOf, tabs } from "#domain/shelf"
import { Command, Component, Head, Router, UiSchema } from "@effect/ui"
import { ToggleGroup } from "@effect/ui-kit"
import { Html, HtmlSubscription } from "@effect/ui/html"
import { Effect, Schema } from "effect"
import { Book } from "../components/book.ts"
import { ShelfCursor } from "../components/shelf-cursor.ts"
import { AppRoute } from "../routes.ts"
import { ItemPage } from "./items/lazy-item-page.ts"

const ShelfRoute = AppRoute.subset(["Shelf"])
type ShelfRoute = typeof ShelfRoute.Type

const selectionOf = (route: ShelfRoute) => {
  const tab = tabOf(route.search.tab)
  return { tab, selected: resolveSelection(tab, route.search.item) }
}

// 初回のview transitionに間に合うよう，詳細ページを先に読み込む
export const PreloadItemPage = Command.make(
  "PreloadItemPage",
  { args: {} },
  () =>
    Effect.tryPromise(() => ItemPage.preload()).pipe(
      Effect.ignore,
      Effect.as(Component.noop)
    )
)

export const ShelfPageMessage = UiSchema.TaggedEnum({
  ToggledTabs: { value: Schema.Array(Schema.String) },
  ClickedBook: { id: Schema.String },
  ClickedPrevious: {},
  ClickedNext: {},
  PressedPrevious: {},
  PressedNext: {}
})

export const ShelfPage = Html.component({
  name: "ShelfPage",
  props: Schema.Struct({ route: ShelfRoute }),
  model: Schema.Struct({}),
  message: ShelfPageMessage
}).make({
  init: ($) => $.set({}).run(PreloadItemPage.make({})),
  update: ($, message) => {
    const select = (id: string) =>
      $.run(Router.patchSearch(AppRoute, $.props.route, { item: id }).pipe(Command.asNoop))
    const step = (delta: -1 | 1) => {
      const { selected, tab } = selectionOf($.props.route)
      if (selected === undefined) return $.model
      const next = stepSelection(tab, selected.id, delta)
      return next === selected.id ? $.model : select(next)
    }
    return ShelfPageMessage.match(message, {
      ToggledTabs: ({ value }) => {
        const next = value[0]
        const { tab } = selectionOf($.props.route)
        // 押されているタブをもう一度押すと空配列が来る
        return next === undefined || next === tab
          ? $.model
          : $.run(
            Router.patchSearch(AppRoute, $.props.route, {
              tab: next === "all" ? undefined : next,
              item: undefined
            }).pipe(Command.asNoop)
          )
      },
      ClickedBook: ({ id }) =>
        id === selectionOf($.props.route).selected?.id
          ? $.run(
            Router.push(AppRoute, AppRoute.Item({ params: { id } })).pipe(Command.asNoop)
          )
          : select(id),
      ClickedPrevious: () => step(-1),
      ClickedNext: () => step(1),
      PressedPrevious: () => step(-1),
      PressedNext: () => step(1)
    })
  },
  subscriptions: () => [
    HtmlSubscription.shortcuts([
      { key: "ArrowLeft", message: ShelfPageMessage.PressedPrevious() },
      { key: "ArrowRight", message: ShelfPageMessage.PressedNext() }
    ])
  ],
  head: () => [Head.title("本棚")],
  view: (h) => {
    const { selected, tab } = selectionOf(h.props.route)
    const items = itemsOf(tab)
    const index = selected === undefined ? -1 : items.findIndex((item) => item.id === selected.id)

    const shelf = selected === undefined
      ? h.p.class("shelf-empty").children("本がありません")
      : h.div.class("shelf-area").children(
        ShelfCursor(h),
        h.div.class("shelf").children(
          h.div.class("shelf-row").children(
            items.map((item, i) =>
              Book(h, item, {
                number: numberOf(item),
                selected: item.id === selected.id,
                offset: i - index
              })
                .key(item.id)
                .on("click", ShelfPageMessage.ClickedBook({ id: item.id }))
            )
          )
        ),
        h.nav.class("shelf-nav").attr("aria-label", "本の移動").children(
          h.button.attrs({ type: "button", "aria-label": "前の本" }).class("shelf-arrow")
            .disabled(index <= 0)
            .on("click", ShelfPageMessage.ClickedPrevious())
            .children("←"),
          h.button.attrs({ type: "button", "aria-label": "次の本" }).class("shelf-arrow")
            .disabled(index >= items.length - 1)
            .on("click", ShelfPageMessage.ClickedNext())
            .children("→")
        ),
        h.p.attr("role", "status").class("visually-hidden").children(
          `${numberOf(selected)} ${selected.title}`
        )
      )

    return h.div.class("shelf-page").children(
      ToggleGroup(h, {
        props: { value: [tab], items: tabs.map((entry) => ({ value: entry.id })) },
        onEmit: ({ value }) => ShelfPageMessage.ToggledTabs({ value }),
        view: (toggleGroup) =>
          toggleGroup.root(h.div.class("shelf-tabs").attr("aria-label", "棚")).children(
            tabs.map((entry) =>
              toggleGroup.item({
                element: h.button
                  .class("shelf-tab")
                  .attrs({ "aria-label": entry.label, title: entry.label }),
                value: entry.id
              }).children(
                h.span.children(entry.short),
                h.span.class("shelf-tab-name").attr("aria-hidden", "true").children(h.span.children(entry.name))
              )
            )
          )
      }),
      shelf
    )
  }
})

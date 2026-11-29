import { bodyColorOf, spineColorOf, textColorOn } from "#domain/cover"
import { findItem } from "#domain/shelf"
import { Head, UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { openBookTransitionName } from "../../components/book.ts"
import { Cover } from "../../components/cover.ts"
import { AppRoute } from "../../routes.ts"

const twoDigits = (n: number): string => String(n).padStart(2, "0")

export const ItemPageMessage = UiSchema.TaggedEnum({})

export const ItemPage = Html.component({
  name: "ItemPage",
  props: Schema.Struct({ id: Schema.String }),
  model: Schema.Struct({}),
  message: ItemPageMessage
}).make({
  init: () => ({}),
  update: ($) => $.model,
  head: ($) => [Head.title(findItem($.props.id)?.title ?? "見つかりません")],
  view: (h) => {
    const item = findItem(h.props.id)
    if (item === undefined) {
      return h.div.class("item-missing").children(
        h.h1("見つかりません"),
        h.p(`"${h.props.id}" という本は本棚にありません。`),
        h.a.attr("href", AppRoute.print(AppRoute.Shelf())).children("本棚に戻る")
      )
    }
    return h.article.class("item-page").children(
      h.div.class("item-text").children(
        h.h1.class("item-title").children(item.title),
        item.summary !== "" && h.p.class("item-summary").children(item.summary),
        item.topics.length > 0 &&
          h.ol.class("item-topics").attr("aria-label", "主なトピック").children(
            item.topics.map((topic, index) =>
              h.li.key(String(index)).children(
                h.span.class("item-topic-number").children(twoDigits(index + 1)),
                h.span.class("item-topic-text").children(topic)
              )
            )
          ),
        h.div.class("item-links").children(
          h.a.attrs({ href: item.url, target: "_blank", rel: "noopener noreferrer" })
            .class("item-source-link")
            .children("元の記事を開く ↗"),
          h.a.attr("href", AppRoute.print(AppRoute.Shelf({ search: { tab: item.stage ?? undefined, item: item.id } }))).class("item-back")
            .children("← 本棚に戻る")
        )
      ),
      h.div.class("item-cover")
        .style({
          "--spine": spineColorOf(item),
          "--body": bodyColorOf(item),
          "--body-ink": textColorOn(bodyColorOf(item)),
          viewTransitionName: openBookTransitionName
        })
        .children(Cover(h, item))
    )
  }
})

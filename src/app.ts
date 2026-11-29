import { Head, Router, UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { ItemPage } from "./pages/items/lazy-item-page.ts"
import { NotFoundPage } from "./pages/not-found-page.ts"
import { ShelfPage } from "./pages/shelf-page.ts"
import { AppRoute } from "./routes.ts"
import { transitionOf } from "./transitions.ts"

export const AppMessage = UiSchema.TaggedEnum({
  ChangedRoute: { route: AppRoute }
})

export const App = Html.component({
  name: "App",
  props: Schema.Struct({ route: AppRoute }),
  model: Schema.Struct({ route: AppRoute }),
  message: AppMessage
}).make({
  init: ($) => ({ route: $.props.route }),
  update: {
    ChangedRoute: ($, { route }) => {
      const types = transitionOf($.model.route, route)
      const step = $.evolve({ route })
      return types.length === 0 ? step : step.viewTransition(types)
    }
  },
  subscriptions: ({ model }) => [
    Router.subscription(
      AppRoute,
      model.route,
      (route) => AppMessage.ChangedRoute({ route })
    )
  ],
  head: () => [Head.titleTemplate((title) => `${title} · yield* books`)],
  view: (h, { route }) =>
    h.div.class("app-body").children(
      h.header.class("app-header").children(
        h.a.class("app-title").attr("href", AppRoute.print(AppRoute.Shelf())).children("yield* books")
      ),
      h.main(
        AppRoute.match(route, {
          Shelf: (route) => ShelfPage(h, { key: AppRoute.printPath(route), props: { route } }),
          Item: (route) =>
            ItemPage(h, {
              key: AppRoute.printPath(route),
              props: { id: route.params.id },
              fallback: (result) =>
                h.p.class("page-loading").children(
                  result._tag === "Failure"
                    ? "ページを読み込めませんでした。再読み込みしてください。"
                    : "読み込み中…"
                )
            }),
          NotFound: ({ params }) => NotFoundPage(h, `/${params["*"]}`)
        })
      ),
      h.a.class("app-credit").attrs({
        href: "https://layoffsandhires.com/engineering",
        target: "_blank",
        rel: "noopener noreferrer"
      }).children("Inspired by layoffsandhires.com")
    )
})

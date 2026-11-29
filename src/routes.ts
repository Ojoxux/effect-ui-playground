import { Route } from "@effect/ui"
import { Schema } from "effect"

export const AppRoute = Route.union({
  Shelf: Route.make("/", {
    search: {
      tab: Schema.optional(Schema.String),
      item: Schema.optional(Schema.String),
      q: Schema.optional(Schema.String)
    }
  }),
  Item: Route.make("/items/:id", { params: { id: Schema.String } }),
  NotFound: Route.make("/*")
})
export type AppRoute = typeof AppRoute.Type

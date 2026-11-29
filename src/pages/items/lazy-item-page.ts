import { Component } from "@effect/ui"

export const ItemPage = Component.lazy(
  "ItemPage",
  () => import("./item-page.ts").then((module) => module.ItemPage)
)

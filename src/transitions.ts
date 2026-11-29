import type { AppRoute } from "./routes.ts"

export const transitionOf = (from: AppRoute, to: AppRoute): ReadonlyArray<string> => {
  if (from._tag === "Shelf" && to._tag === "Item") return ["open"]
  if (from._tag === "Item" && to._tag === "Shelf") return ["close"]
  return []
}

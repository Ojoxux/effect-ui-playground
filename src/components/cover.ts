import type { Item } from "#domain/item"
import { sourceLabels } from "#domain/cover"
import type { Html } from "@effect/ui/html"

export const Cover = <M>(h: Html.H<M>, item: Item) =>
  h.span.class("book-cover").attr("aria-hidden", "true").children(
    h.span.class("book-source").children(sourceLabels[item.source]),
    item.emoji !== null && h.span.class("book-emoji").children(item.emoji),
    h.span.class("book-cover-title").children(item.title),
    h.span.class("book-cover-author").children(item.author)
  )

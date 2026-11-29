import type { Item } from "#domain/item"
import { bodyColorOf, clampText, spineColorOf, textColorOn } from "#domain/cover"
import type { Html } from "@effect/ui/html"
import { Cover } from "./cover.ts"

export interface BookOptions {
  readonly number: string
  readonly selected: boolean
  readonly offset: number
}

export const openBookTransitionName = "open-book"

export const Book = <M>(h: Html.H<M>, item: Item, options: BookOptions) => {
  const color = spineColorOf(item)
  const body = bodyColorOf(item)
  return h.button
    .attrs({
      type: "button",
      "aria-label": `${options.number} ${item.title}`,
      "aria-current": options.selected ? "true" : "false"
    })
    .class(options.selected ? "book book--selected" : "book")
    .style({
      "--spine": color,
      "--ink": textColorOn(color),
      "--body": body,
      "--body-ink": textColorOn(body),
      "--d": String(options.offset),
      viewTransitionName: options.selected ? openBookTransitionName : undefined
    })
    .children(
      h.span.class("book-tilt").children(
        h.span.class("book-box").children(
          h.span.class("book-spine").attr("aria-hidden", "true").children(
            h.span.class("book-number").children(options.number),
            h.span.class("book-title").children(clampText(item.title, 34)),
            h.span.class("book-author").children(clampText(item.author, 14))
          ),
          Cover(h, item),
          h.span.class("book-pages").attr("aria-hidden", "true")
        )
      )
    )
}

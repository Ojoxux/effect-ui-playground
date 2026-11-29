import type { Html } from "@effect/ui/html"
import { AppRoute } from "../routes.ts"

export const NotFoundPage = <M>(h: Html.H<M>, path: string) =>
  h.div(
    h.h1("ページが見つかりません"),
    h.p(`"${path}" は存在しません。`),
    h.a.attr("href", AppRoute.print(AppRoute.Shelf())).children("本棚に戻る")
  )

import { Router } from "@effect/ui"
import { DevTools } from "@effect/ui-devtools"
import { BrowserHost, BrowserRouter } from "@effect/ui/html"
import { Effect, Layer } from "effect"
import { App } from "./app.ts"
import { AppRoute } from "./routes.ts"

const Main = BrowserHost.mount(
  App,
  Router.props(AppRoute),
  document.getElementById("root")!
).pipe(
  Layer.provide([
    BrowserRouter.layer({ routes: AppRoute }),
    DevTools.layer({ position: "BottomRight" })
  ])
)

Layer.launch(Main).pipe(Effect.runFork)

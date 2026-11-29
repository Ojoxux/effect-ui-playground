import { defineConfig } from "cf/config"

export default defineConfig({
  worker: {
    name: "yield-books",
    compatibilityDate: "2026-11-29",
    assets: { notFoundHandling: "single-page-application" }
  }
})

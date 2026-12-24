import * as Cloudflare from "@alchemy.run/cloudflare";
import * as Alchemy from "alchemy";
import * as Effect from "effect/Effect";

export default Alchemy.Stack(
	"yield-books",
	{
		providers: Cloudflare.providers(),
		state: Cloudflare.state(),
	},
	Effect.gen(function* () {
		const site = yield* Cloudflare.Website.Vite("Site", {
			name: "yield-books",
			assets: { notFoundHandling: "single-page-application" },
			domain: "yield-books.ojoxux.com",
			compatibility: { date: "2026-11-29" },
		});

		return { url: site.url };
	}),
);

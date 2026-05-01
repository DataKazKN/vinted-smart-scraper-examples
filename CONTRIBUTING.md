# Contributing

This repo holds runnable examples for [Vinted Smart Scraper on Apify](https://apify.com/kazkn/vinted-smart-scraper). Contributions that help users get to "first successful call" faster are very welcome.

## Reporting issues

Open a GitHub issue with:
- Which example file you ran (`examples/...`)
- The command you executed
- Expected vs actual output (stack trace welcome)
- Your runtime version (`node -v`, `python --version`, etc.) and OS

If your issue is about the actor itself (not these examples), it lives in a different place:
- Open an issue on the actor: [console.apify.com/actors/4UAPrwZb1XOlkCJKK/issues](https://console.apify.com/actors/4UAPrwZb1XOlkCJKK/issues)

## Suggesting a new example

Open an issue with the `enhancement` label. Tell us:
- Language / framework / tool you'd like an example for
- The use case (e.g. "I want to drop this in a Make scenario", "I run cron on a Hetzner box")
- Whether you'd like to write it yourself or are requesting it

Good candidates we'd accept right away:
- Bun / Deno
- Go
- Rust
- Zapier / Make
- Cloudflare Workers
- AWS Lambda
- Supabase Edge Functions

## Pull requests

1. Fork, branch from `main`
2. Add your example under `examples/<name>.<ext>`
3. Add a one-line entry in the README's example table
4. Run the example end-to-end against a real (free-tier) Apify token to verify it works
5. Open a PR with:
   - The exact command you used to test
   - The first item of the dataset you got (redact your token)

## Style

- Keep examples **as small as they can be** while still working — readers are scanning, not studying.
- Prefer **stdlib** or the official SDK (`apify-client`). Avoid pulling in heavy frameworks just to demonstrate one call.
- Hardcode `searchText` to something realistic (`"nike air max 90"` is fine — it's neutral and returns plenty of results).
- Use `<APIFY_TOKEN>` as the placeholder. Don't ever commit a real token, even in comments.
- Comment the unusual lines, not the obvious ones.

## License

By contributing, you agree your contribution is MIT-licensed (same as the rest of this repo).

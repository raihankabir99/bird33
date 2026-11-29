<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Storefront Architecture

- Keep all commerce calculations (SAR formatting, shipping threshold, cart line mutations, catalog filtering/sorting) as pure functions in `src/lib/commerce.ts` so UI state and unit tests share one source of truth.
- Manage locale (`en` / `ar`), `dir` synchronization, cart, wishlist, and demo order history inside `StoreProvider` (`src/context/store-context.tsx`) using post-hydration `localStorage` effects to avoid SSR hydration mismatches.
- Author all catalog items and UI copy bilingually in `src/data/catalog.ts` and `src/data/store-copy.ts`, and style directional spacing/icons with CSS logical properties (`ps-`, `pe-`, `ms-`, `me-`, `start-`, `end-`, `rtl:rotate-180`) so Arabic RTL works automatically.
- Keep all visual colors and surfaces in `src/styles.css` OKLCH design tokens (`--surface`, `--primary`, `--primary-hover`, etc.) rather than hardcoded color utility classes in components.

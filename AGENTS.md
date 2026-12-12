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

## Project rules
- Data lives in src/lib/store.ts (localStorage repos mirroring planned tables in docs/supabase-schema.sql); components use its hooks only, so a Lovable Cloud swap touches only that file. Why: user asked for localStorage now, Supabase later.
- Admin login (/admin) is a client-side demo check against store settings; replace with real auth + roles when Cloud is enabled. Why: no backend yet.
- Cart math is pure in src/lib/cart-math.ts with tests in src/test/cart-math.test.ts.
- Shop chrome (header, footer, cart drawer, dialogs) renders in __root.tsx except on /admin.
- Order notifications go to Telegram via src/lib/telegram.functions.ts (connector gateway, chat from TELEGRAM_CHAT_ID secret), called from createOrder in store.ts. Why: owner wants orders in their bot; token never in client code.

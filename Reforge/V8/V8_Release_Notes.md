# Reforge V8 — Recycler Workshop
Upgrade of Reforge V7.1. Activates via the existing `reforge:station` block. Same pack and module identifiers, credit keys, history, favorites, statistics, block and item IDs. Copy your world before upgrading.

## New and improved
- Copper/teal table art with illuminated status face on all four sides, a distinct intake surface, low-level block light, updated pack badge and two new native action icons; no vanilla texture replacement. Table asset paths now live under Reforge-specific subdirectories.
- Dashboard shows recoverable quantities, available inventory slots, exact candidates, protected item types, queue and saved credit count.
- Personal protection vault: persistently lock/unlock item types across all copies. The transaction engine enforces protected types against source consumption, secondary costs and existing stack changes. Search and protected-only view; queued items must be removed before locking their product.
- Optional mass recycling hotbar protection: excludes slots 1–9 from selection, secondary ingredient costs, and destination writes. Direct and individually configured recovery remain explicit.
- Material recovery lab: ingredient search and rank by potential amount or name, real product sprites, estimated ingredient totals (read-only, not a combined transaction), repeat products from recent history with a new confirmation, pinned recipe encyclopedia shortcut, direct one-item recycling from held stack.
- Quick batch filters: category or pinned products, in addition to manually selected products or all eligible exact recipes.
- Editable queue: grouped or individual slot selection, per-entry status, quantity editing, move earlier/later, recipe and ingredient inspection, removal, clear, combined refund preview.
- Clearer preflight: before/after free slots, changed slot counts and specific missing space. Queued slots are protected from secondary costs and refund allocations in other transactions.
- Preferences: default quantity (all, one, half, one recipe batch), optional completion sound and accessible name labels. All still require a deliberate final confirmation.
- Recent material ledger, timestamped new history, existing records retained.
- Search caches up to 24 normalized query/mode results; invalidated on custom recipe registration. No passive gameplay loop added. Native forms remain ordinary Bedrock APIs.
- 983 indexed item types, 1,720 recovery routes, 1,466 icon mappings retained from V7.1. Durability-independent refunds. Unknown mod recipes cannot be inferred automatically and require supported recipe integration.

## Test status
Source, package, API declaration and simulated form/engine tests passed. Real Minecraft gameplay is still unverified. The optional QA world starts with an actual placed table and a damaged diamond sword. Import and enter, tap the table, preview then cancel, close/reopen and confirm; expected inventory = 2 diamonds + 1 stick. Helper is separate from the add-on.

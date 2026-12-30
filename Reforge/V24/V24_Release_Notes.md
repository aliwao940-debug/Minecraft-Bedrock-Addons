# Reforge V24 · Faster Workshop

Fixes the reported two-diamond partial-credit confirmation, slow menu navigation, and difficult-to-find language settings.

## Complete material recovery only
- No new partial-credit transactions from the recycler's regular inventory screen. Recipes that cannot return anything are omitted from selection; if none are viable, the item stays untouched and the required quantity is shown.
- Only complete batch quantities are selectable. A 9-diamond → 1 diamond-block recipe requires 9 diamonds; a stack of 10 consumes 9 and keeps 1. A stack of 2 will not present that recovery as feasible. Existing valid historical credits may complete the exact same recipe; no credit records are silently deleted.
- Normal positive refund confirmation shows input and actual material sprites, signed quantities, Cancel/Recycle, and concise leftover/old-credit information only if relevant. Actual capacity, table proximity, source fingerprints, protection, rollback and credit revalidation remain enforced.
- The original 1,818 route catalog and V23 transaction engine are unchanged.

## Faster interface
- Remove oversized hidden gallery variants, collapse rarely used multi-input review styles into the generic sprite grid, share inventory item controls by valid native index. 569 → 304 indexed buttons, roughly 47% fewer; server_form.json roughly 45% smaller. Larger generic galleries use the working scrollable native list instead of duplicating hidden panels. Existing one-input recovery visual layout and sidebar placement are preserved.
- Dashboard uses occupied/free slot metadata, zero inventory stack reads on open, no recipe/ingredient scans. Fingerprint only the selected visible stack group instead of every displayed group. Registry listing uses one ItemTypes.getAll pass with a fallback for missing items. Tag scanning starts only for the selected tagged route. Opening is scheduled next tick; busy retry interval two ticks.
- Disposable test world helper reduced its polling frequency and stopped repeated action-bar updates; chest contains 10 diamonds and one upgrade template for explicit regression tests.
- Actual FPS/latency has not been measured in Minecraft. Static/source and mock regression tests verify fewer controls and work; exact release includes both pack manifests v24.0.0 with existing UUIDs.

## Direct language setting
Main screen fourth button: **Settings & Language**. Language / اللغة is the first settings tile. English and Arabic persist per player. Recovery Journal remains inside Settings. Both languages retain icons and search.

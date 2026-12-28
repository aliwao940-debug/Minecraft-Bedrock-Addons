# Reforge | Recycler Table — v7.1
Standalone Minecraft Bedrock add-on for mobile, Windows and multiplayer worlds. Built from the official Bedrock 1.26.70.3 recipe data, using stable @minecraft/server 2.0.0 and @minecraft/server-ui 2.0.0. No vanilla file replacement, no periodic gameplay loop, no external network or permissions.

## Install and start
Open `Reforge_V7_1.mcaddon` in Minecraft. Activate its Behavior Pack and Resource Pack on a **copy** of your world. Target Bedrock 26.70.x; minimum engine is 1.21.90 but older versions lack newer recipe items. No experimental APIs are intentionally used.

### Craft and place the Recycler Table
Open a normal crafting table and use this pattern:

```
I C I
C T C
I R I
```

I = iron ingot (4 total); C = copper ingot (3 total); T = crafting table (1); R = redstone dust (1).

1. Place the **Reforge Recycler Table** in your world.
2. Use/interact with that block (tap/interact on mobile; right-click on mouse, not attack or mine).
3. To recycle the entire selected hotbar stack, tap **Recycle held stack** on the table dashboard.
4. Review the consumed items, material returns, any extra requirements, and saved credits, then tap the explicit **Recycle** confirmation. Use the advanced route and ingredient picker where required. Back/cancel never consumes anything.

In creative or in a disposable test world with commands enabled: `/give @s reforge:station`. The block remains `reforge:station`, so existing placed V1–V6 stations become Recycler Tables with the new textures. The old portable item (`reforge:recycler`) has been hidden from creative inventory and cannot open the recycler. It can still be held or traded, and combining it with one ordinary crafting table (shapeless) creates one Recycler Table instead. No replacement of vanilla blocks or asset files.

## V7.1: test-driven UI cleanup

Exact full refunds no longer display an unnecessary zero-to-zero credit row. Partial credits and consumed existing credits remain visible; quantities use correct singular/plural wording in the table dashboard and safety check. No recipe, resource path, transaction or saved-data identity changed.

## V7: table-centered workflow

| Panel | What it does |
| --- | --- |
| **Recycle held stack** | The whole selected hotbar slot goes straight to a refund review. One confirmation commits an exact recipe; ambiguous recipes still ask which original recipe/material. Named/enchanted gear is warned explicitly. |
| **Recycle all exact items** | Goes directly to a combined review for ordinary, exact, untagged, unreserved items in your inventory. The explicit final confirmation is required. No guessed recipe, no named/enchanted or protected item, no slots reserved by the queue. |
| **Choose items to recycle** | A dedicated inventory browser with actual sprite, quantity, durability and status; choose a quantity and original materials. Separate filters/search panel offers six categories, four sorts, grouped or individual slots, pinned-only, and unavailable visibility. |
| **Quick batch recycle** | Manually select exact products or choose all to review in one transaction. |
| **Advanced recovery queue** | Add different products, select quantities and concrete recipe variants, preview the combined material refund, remove entries or clear without consuming. Queued slots are reserved against other table recycling actions. Individual-slot mode can be used to inspect unreserved slots when grouped items span a reserved slot. |
| **Recipe encyclopedia** | Search product or returned ingredient, filter crafting station, examine recipes and pin favorites. No changes to inventory. |
| **Recovery records & credits** | Access saved recipe credit rows, transaction history, lifetime statistics and an inventory safety check showing protective or unavailable slots and queue reservations. |
| **Table settings & help** | Toggle readable names in sprite-led previews (saved per player), detailed instructions, and the crafting/migration guide. |

V7 keeps the sprite-and-quantity-first style from V6, with readable fallback names for ambiguous, unknown or shared icons. It preserves the player's exact recipe credit keys and history, statistics, sorting, favorites, and category settings. The forms are native Bedrock UI and not a simulated chest/container. Table texture and pack art now identify a copper-trimmed workbench. A table session is tied to the interacted real block and dimension; walking more than eight blocks away, changing dimension, or losing the table closes the session without committing a pending transaction. Temporary queue is cleared on closing the session. No automatic recycling or background item removal.

## V6 icon-led UI
- Actual Bedrock resource texture references instead of generic gear/material symbols: 1,466 registered vanilla identifiers have verified PNG paths in the official v1.26.70.3 sample tree, including 1,206 of 1,215 concrete recipe products/ingredients. Item sprites are used when available; block icons use their actual face textures (not 3D inventory renders).
- Individual, batch and queue previews now show separate icon buttons labeled “Consume 1”, “Return 2”, “Also required 3” or credit quantity. No item text is necessary for distinct icons; ambiguous block variants, shared icons and missing or custom textures keep a name for identification. Tapping an item shows its identifier/quantity; it never consumes anything. Every preview page must be traversed before explicit confirmation; cancel remains non-destructive.
- Inventory, recipe browser, recipe selection, tag material picker, quick batch selection, queue rows/details, saved credits, and new recovery history records use actual material or item icons and quantity-first labels. Earlier history text remains readable. Quick batch selection is now an icon-led toggle list, not a text-only modal. Ingredient variants are chosen in a native icon picker rather than a dropdown.
- Vanilla resource files and fonts are untouched: the add-on references installed asset paths, doesn't redistribute Minecraft sprites or alter other UI packs. Native action forms support button icons, but not inline item images inside plain body text, sliders, and chat notifications. Custom add-ons can supply texture paths via the existing trusted integration's optional `icons` dictionary, e.g. `"icons":{"example:hammer":"textures/items/example_hammer","example:alloy":"textures/items/example_alloy"}`; they must provide those files in their own installed RP. The API cannot enumerate resource texture files at runtime, so unknown mod icons are visibly labeled and not guessed.
- All prior engine/catalog files remain byte-identical and existing credit/history identifiers and pack UUIDs are retained. The actual native form appearance remains pending Minecraft testing. Source tooling and mock UI tests verify requested icon paths, quantities, custom and fallback behavior, explicit confirm, cancel, and paging.

## V5 advanced recycling
- A configurable, temporary recovery queue complements V4's Quick batch: add each product, select any available route, choose partial or full stack quantity and resolve tagged materials. The queue supports multiple products and different concrete ingredient variants; inspect, remove or clear entries without changing inventory, then page through one combined refund preview. A slot cannot be reserved twice. Exiting Reforge discards the temporary queue without consuming items.
- One atomic transaction for the entire queue, including saved recipe credits. Repeated identical credits are accumulated in entry order, different recipe/ingredient identities stay separate. Re-check inventory, recipe and credit state on confirm. All source items and byproducts are consumed before any refund is allocated. No refunds can fund another recipe in the same batch. Names/enchants require the explicit preview warning; protected items are excluded. Data stays intact on cancellation or rejected preflight.
- Recipe encyclopedia now searches by returned material or product, including dynamically discovered ingredient-tag members. Filter by crafting/stonecutter/smithing/furnace/custom recipe and pin up to 128 favorite products. Inventory has four persistent sorting modes, favorite markers and categories. New player-only counters track completed transactions, recycled units and recovered materials beginning in V5; V4 history retained. Data is saved per player. 18 coordinated native action icons.
- Exact V4 catalog, pack UUIDs and credit key serialization check preserved; all 983 original item types/1,720 route definitions retained. Upgrade in a disposable world first, without deleting previous packs or saves.

## Retained V4 dashboard and features
- Compact green/gray native Bedrock forms, with live inventory counts, grouped or individual selection, search, seven-product pagination, six browsable categories and saved display preferences. The visual concept uses native forms; no replacement of the vanilla inventory UI or external API is required.
- Quick batch recycler: manually select multiple eligible product types, or select all ordinary eligible products. Preview every material and extra cost across multiple pages before one explicit confirm. Only unique recipes with concrete ingredients qualify for quick batch; alternate/tagged recipes, named and enchanted equipment remain available in individual mode. Recipe provenance is never guessed automatically. All selected source inputs and required byproducts are consumed before any refunds are allocated, so a refund cannot fund a second recipe in the same transaction. Missing ingredients, conflicting inventory or overflow rejects the entire batch.
- Recovery history remembers the most recent 12 successful recovery summaries; recipe encyclopedia searches all indexed products, shows multiple recipes and ingredient summaries without consuming inventory; new batch, book and history icons and dedicated copper-trimmed station front texture.
- V3 catalog remains byte-identical, including recipe IDs and credit identities; same player dynamic-property identifier and pack UUIDs retained. V3 credit key continuity passed a mock acceptance test: one saved plank credit plus three planks returns one log and clears the ledger. Live save/reload upgrade remains to be verified in Minecraft.

## Retained V3 performance and reliability
- Copy-on-write recovery clones only modified inventory slots and checks only their metadata before a synchronous commit. In a representative 36-slot mock test, V3 uses 3 stack clones versus 72 in V2 (95.8% fewer); this is a code-level metric, not measured device FPS.
- Cached registered-item and recipe lookups, item labels and icons, and one shared tag scan; direct single-recipe items skip the redundant selection form. Tagged recipe scans can start while the recipe picker is open. The menu fingerprints only actionable slots on the visible page and does not mix protected slots into ordinary stacks.
- Keeps V2 dynamic-property credit identifier and pack UUIDs for a data-preserving upgrade. Paginated stored credits, duplicate-use coalescing, stale adventure-mode restriction checks, and rollback for failed credit writes. V2, V3 and V4 remain downloadable.

## What it does
- 1,946 official recipe records scanned; 1,731 compiled; 1,720 distinct routes covering 983 output identifiers. Shaped, shapeless, stonecutting, smithing and supported furnace transformations.
- 100% ingredients, regardless of remaining durability. Smithing returns the template, base and upgrade material; the recovered base is a new unenchanted item.
- Bulk mode groups same-type unmodified stacks, with individual slot mode, search, paging and dedicated icons. Named/enchanted items are listed separately. Partial recipe credits are persistent per player and exact ingredient/recipe combination: 1 oak plank saves 1/4 credit, and the next 3 complete a log refund. Five planks return one log and save 1/4 credit. The preview explicitly shows credits before committing. One diamond sword returns 2 diamonds and 1 stick.
- Multiple recipes are explicitly selectable. For tagged ingredients, choose a currently registered matching item; original ingredients are not recorded by Bedrock. Alternative recipes can permit material conversions, so do not treat this as a balanced economy mod.
- Secondary recipe outputs must be supplied as well, e.g. cake + 3 empty buckets returns 3 milk buckets, 3 wheat, 2 sugar and 1 egg.
- No inventory drops on overflow; preflight then commit synchronously, rechecking changed slots. A credit save failure rolls back inventory writes. Locked items, items with dynamic properties, storage items (including shulker boxes and bundles), and the recycler itself are not consumed. Enchantments and custom names are not recreated.
- Items without crafting/processing recipes, inaccessible metadata variants such as colored banners and potion effects, and incompatible recipes are explicitly unsupported, not guessed.

## Other add-ons
The stable Bedrock Script API exposes registered items and tags, but not a complete global recipe registry. Reforge cannot automatically infer unknown recipes from arbitrary installed packs. It dynamically resolves loaded ingredient tags and can index any accessible behavior pack's ordinary JSON recipes, including namespaced custom items.

The four companion add-ons were inspected; their distributed archives contain no crafting recipe JSON files to merge.
To extend the catalog using the original official recipe directory plus additional packs (directories, .mcpack, .mcaddon, .zip):
```sh
python compile_recipes.py YourMod.mcaddon OtherMod.mcpack --base-catalog Reforge_BP/scripts/catalog.js
python build.py
```
To rebuild the entire vanilla catalog use the sample behavior_pack as the first input and omit --base-catalog. You can obtain the official sample tag at https://github.com/Mojang/bedrock-samples/releases/tag/v1.26.70.3. Pass packs in actual override order. Do not publish other authors' packs. The compiler does not ship their assets.

Trusted behavior packs can also register their own custom recipe at world load without recompiling by issuing an operator-level script event:
```
/scriptevent reforge:register_recipe {"product":"example:hammer","id":"example:hammer_recipe","n":1,"in":[["example:alloy",4],["minecraft:stick",2]],"extra":[]}
```
The item IDs must exist in the loaded world; tags may use #namespace:tag. Registration is in memory for the current world session. Send again on reload. Do not let untrusted players register arbitrary recipes.

## Verification
Node simulated transaction and UI flow tests: `node tests/engine.test.mjs`, `node tests/optimization.test.mjs`, `node tests/ui-flow.test.mjs`, `node tests/multi.test.mjs`, `node tests/queue.test.mjs`. JavaScript syntax and type checks against official 2.0.0 API declarations, recipe count and identifier validation against Mojang item metadata, nested archive and manifest checks. See the CI run for dedicated-server test status. A headless dedicated server cannot render the Android UI; Realm and physical-device tests remain separate. Test a disposable copy before installing on your main world.

V7 verification: 11,280 single-product, 12,288 multi-product and 9,216 configurable-queue deterministic credit scenarios, real code execution with mock inventory and UI APIs, all original V2/V3 regression tests, saved-credit continuity, metadata-conflict, overflow, and atomic rollback checks. Engine, catalog and item texture table are byte-identical to V6. All prior mocked UI scenarios passed using the native block interaction event, plus V7 direct-held, direct-all, table-distance/removal, protected/named/queued exclusions, cancellation, accessibility preference, legacy retirement and safety panel tests. The current Minecraft runtime was not available; real in-game rendering, interaction and save/reload upgrade still need verification.

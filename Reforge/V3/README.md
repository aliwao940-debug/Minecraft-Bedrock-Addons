# Reforge | Item Recycler — v3.0
Standalone Minecraft Bedrock add-on for mobile, Windows and multiplayer worlds. Built from the official Bedrock 1.26.70.3 recipe data, using stable @minecraft/server 2.0.0 and @minecraft/server-ui 2.0.0. No vanilla file replacement, no periodic gameplay loop, no external network or permissions.

## Install
Open `Reforge_V3.mcaddon` in Minecraft. Activate its Behavior Pack and Resource Pack on a **copy** of your world. Target Bedrock 26.70.x; min engine is 1.21.90 but older versions lack newer recipe items. No experimental APIs are intentionally used.

Craft **Reforge Recycler**:
```
 I
ICI
 R
```
I = iron ingot; C = copper ingot; R = redstone dust.

Or craft and place **Reforge Station**:
```
ICI
CTC
IRI
```
T = crafting table. Hold and Use the portable recycler, or interact with the station. A mobile-friendly inventory form opens. Select an item, choose the recipe and quantity, and confirm the exact refund. For testing with commands: `/give @s reforge:recycler` or `/give @s reforge:station`.

## V3 performance and reliability
- Copy-on-write recovery clones only modified inventory slots and checks only their metadata before a synchronous commit. In a representative 36-slot mock test, V3 uses 3 stack clones versus 72 in V2 (95.8% fewer); this is a code-level metric, not measured device FPS.
- Cached registered-item and recipe lookups, item labels and icons, and one shared tag scan; direct single-recipe items skip the redundant selection form. Tagged recipe scans can start while the recipe picker is open. The menu fingerprints only actionable slots on the visible page and does not mix protected slots into ordinary stacks.
- Keeps V2 dynamic-property credit identifier and pack UUIDs for a data-preserving upgrade. Paginated stored credits, duplicate-use coalescing, stale adventure-mode restriction checks, and rollback for failed credit writes. V2 remains downloadable.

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
Node simulated transaction and UI flow tests: `node tests/engine.test.mjs`, `node tests/optimization.test.mjs`, `node tests/ui-flow.test.mjs`. JavaScript syntax and type checks against official 2.0.0 API declarations, recipe count and identifier validation against Mojang item metadata, nested archive and manifest checks. See the CI run for dedicated-server test status. A headless dedicated server cannot render the Android UI; Realm and physical-device tests remain separate. Test a disposable copy before installing on your main world.

V3 verification: 11,280 deterministic credit scenarios, real code execution with mock inventory and UI APIs, all original V2 regression tests, metadata-conflict and rollback checks. Android Appetize rejected Minecraft before launch, so in-game behavior remains unverified.

# Reforge V20 — stability audit

## Result
All automated release checks passed. V20 retains the V18/V19 interface and pack UUIDs; no change to the Recycler Table recipe or durability-independent refund policy. The catalog now has 1,042 product types and 1,818 distinct recipe routes. Two storage routes are deliberately blocked as their contents cannot be safely restored.

## Reproduced defects and fixes
| Area | Defect or risk | Fix and regression evidence |
|---|---|---|
| Inventory transactions | A write could mutate a slot and then throw; undo was only attempted for completed writes. Also, a failed undo could prevent later slots from being restored. | Track attempts before writes, verify every write, attempt every rollback independently, verify the restored state. Fault-injection tests for all 1,816 available recipe routes. |
| Credits | A credit update could fail after inventory writes; the property could be partially committed. Invalid JSON or credit keys could close menus during normal use. | Validate saved credit structure without deleting it, compensate previous property value on write failure, and verify the credit write. Pause further recycling if restoration cannot be verified. Corrupt data remains intact. |
| Stale inventory | Type/amount/lore alone do not fully identify hidden stack variants, and free-space changes during a form could invalidate the presented preview. | Native stack compatibility check where supported, preserve selected snapshot, revalidate every touched slot and require matching preview capacity before commit. |
| Non-stackable data | An opaque metadata-sensitive item could be consumed as a secondary ingredient. Custom storage detection only used one component name. | Reject incidental opaque non-stackable costs; recognize storage, inventory and container components where exposed. Keep shulkers and bundles protected. |
| UI lifetime | Older forms had arbitrary loop limits, eventually closing the menu in a long session. Busy retries reused modal instances. | Interaction loops now end on explicit cancel or unavailable table, not arbitrary count. Fresh modal construction for busy retries. Tested 165 successive dashboard round trips. |
| Multiplayer/reconnect | A disconnected player could leave an active session blocking a later interaction. | Clear session state on departure; identity-gated asynchronous open and cleanup. Simulated disconnect during confirmation and reconnect passed. |
| Sidebar routing | Sidebar choice depended on visible title text; malformed page counts could select an unavailable UI variant. | Explicit scoped routing marker, valid count/footers only, safe list fallback. Same geometry and native index mapping. |
| UI cost | Recipes and inventory duplicated 147 identical explicitly indexed controls. | One shared sidebar layout; 639 indexed controls instead of 786. All 21 inventory and 21 recipe variants pass exact-index tests. |
| Recipe search | Registering a custom recipe during asynchronous ingredient search could invalidate cache entries mid-use. Long searches could do too much work in a tick. | Snapshot product list, revision-check local entries, bound retries and query length, cooperate with tick scheduler. Tested concurrent registration. |
| Original material | Recipes with multiple tagged slots forced all ingredients to one material type. | Optional mixed-material allocation per recipe; retain the easy all-one-material default and exact count. The original tag or recipe is never guessed. |
| Categories/names | Bowl matched the "bow" category; redstone matched stone. Long custom names and formatting could obscure item cards. | Token-safe category rules, preserve aliases and sanitized compact labels. |
| Catalog compiler | Superseded/deprecated duplicate rows could remove valid recipes depending on archive order. | Deterministic archive reading and valid-recipe precedence within a pack; retain all V19 routes and restore crimson-slab barrel and cobweb-to-string. Rebuild is byte-identical. |
| Assets | Verify every catalog product/ingredient, texture, JSON and manifest path. | 1,042 registered products; all concrete ingredient IDs exist in Mojang metadata; all 1,471 mapped icons resolve in official tree or pack. Complete package JSON/PNG validation. |

## Tests performed
- Whole catalog: 1,816 simulated exact refund transactions, 820 partial-credit cases, 1,816 injected write failures with verified restoration; 2 protected storage routes. All 1,818 routes accounted for.
- Earlier deterministic credit, inventory-fit, rollback, indexing and optimization regressions remain passing.
- Native-form mock flows: damaged sword, non-equipment products, mixed plank recipe, filtering, pagination, protection, unsafe changes, template recovery, recipe guide, malformed credits, busy retry, and disconnect/reconnect.
- Official Script API 2.0.0 declaration/type check; archive integrity; UUID continuity; test world embeds exact release packs.
- Layout: title gates, native indices, textures, sidebar geometry, review splits, footer variants, and readable palette checks.

## Sources
- [Mojang Bedrock Samples v1.26.70.3](https://github.com/Mojang/bedrock-samples/releases/tag/v1.26.70.3) — recipes, registered item IDs and complete resource tree.
- [Microsoft ItemStack reference](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/itemstack?view=minecraft-bedrock-stable) — native stack matching and accessible metadata.
- [Microsoft FormCancelationReason reference](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server-ui/formcancelationreason?view=minecraft-bedrock-stable) — busy vs user cancellation.
- [Microsoft system.run guide](https://learn.microsoft.com/en-us/minecraft/creator/documents/scripting/system-run-guide?view=minecraft-bedrock-stable) — cooperative tick budgeting.
- [Microsoft ActionFormData reference](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server-ui/actionformdata?view=minecraft-bedrock-stable) — native asynchronous forms.

## Remaining limits (not claimed fixed)
Actual Minecraft Android rendering and game-client behavior need a device test. The official BDS link API returned the 1.26.71.1 Linux server URL; the binary download returned HTTP 503. The client was not launched. The automated tests simulate Minecraft objects; they do not establish a crash-free real game session. Bedrock 2.0.0 cannot expose every opaque variant or storage content. Manual variants require the original recipe choice, and unobservable potions and unsafe containers remain protected. Without engine support for atomic transactions, any failure stopping both writes and their rollback cannot be guaranteed recoverable; the code reports that rather than claiming that nothing changed. Other add-ons may override the shared server form file; Classic fallback remains available.

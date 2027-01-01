# Farmwright V4 | Automatic Farms

Corrective rebuild of V3: actual machines, a placeable table, simpler names and native smooth font.

## Fourteen active designs
- Wheat, Carrot, Potato, Beetroot and Nether Wart Farm: redstone-powered physical pistons, hopper minecarts under the soil, hopper lines, actual item drops, and automatic replanting consuming actual seed reserves.
- Sugar Cane and Bamboo Farm: physical observers, dust, pistons above the retained base, and paid hopper minecarts. A fallback sensor can pulse actual redstone if growth updates are missed.
- Pumpkin and Melon Farm: stems preserved, downward pistons powered when real fruit grows.
- Cactus Farm: native collision break plus hopper minecart collection (some cactus drops may be destroyed by touching cactus).
- Egg Farm: paid starter chickens and a collecting hopper floor.
- Honeycomb and Wool Farm: paid starter bees/sheep, stocked shears, real dispenser pulses and hopper collection. Refill worn shears.
- Mob Farm: dark spawn platform, four water channels, fall shaft and hopper collection; actual natural spawn conditions govern mob mix and rates.

Only these 14 are newly craftable. V1–V3 manual/decorative IDs are hidden compatibility records so existing worlds retain their blocks. The experimental new kelp layout is held out of the catalog pending surface collection verification. No guaranteed iron/gold/XP farm is claimed. The new controller does not manufacture harvest drops. It powers a real adjacent redstone block, or replants only with actual seeds. Native observers and vanilla gravity/hopper mechanisms run independently. Paid starter animals, minecarts and supplies are initialized once after physical construction.

## Craft and use
Craft the placed Farm Crafter table with:
Copper / Iron / Copper
Redstone / Crafting table / Redstone
Copper / Iron / Copper

An old handheld Farm Crafter can be converted using a shapeless crafting recipe. Interact directly with the placed Farm Crafter table. New placeable blocks have simple names, such as Wheat Farm and Nether Wart Farm. Search, inspect icon-based material prices, choose a supply chest if desired, and craft. Only plain materials are consumed, and the farm block always goes into the player inventory. Stay within seven blocks of the table. Place on a clear site facing away from yourself, then stay outside the planned footprint until the phased assembly completes. Verified rollback retains a farm block on a blocked/failed site; an incomplete failure is locked and is not duplicated.

## Font and UI
Farmwright no longer bundles the broken glyph atlas seen in the user's actual V3 Android screenshot. The title-gated UI uses Mojang's native smooth font, plain ASCII counts, and no forced bold formatting. The shared router preserves Reforge V35 layout geometry and native click indexes, changing the scoped label fonts to smooth. Keep Farmwright V4 above Reforge V35 in the active resource pack list; other global UI packs may conflict. Material cards show actual icons, required and available quantities; tap for the item name. Only current farm model images are bundled; old controller pages use a fallback badge.

## Combined test world
Import Reforge_V35_Farmwright_V4_Combined_Test_World.mcworld. It includes exact Reforge V35 and Farmwright V4 pack bytes and a separate disposable helper. First spawn places the Reforge Table on the left and Farm Crafter table on the right, gives a damaged diamond sword and seven new ready-to-place farm blocks, and stocks actual ingredients for another Wheat Farm split between player and nearby chest.

Go at least 30 blocks from the lab, face away, place and remain outside the farm footprint. Inspect pistons, observers, wire, hoppers, minecarts, and actual outputs. Native growth can be accelerated in this disposable lab using /gamerule randomtickspeed 20, then restore 1. Never test first in a valuable world.

## Verification and limitations
14 active farms, 56 staged rotations, 128 actuator/collection geometry contracts, 616 starter spawn mocks, 44 actual power-block command tests, 20 seed-backed replant tests, split stock debits, table entrypoint flow, 46 indexed layout variants and stable Script API typecheck passed. These tests are mock/static, not native piston physics, crop growth, font rendering, live item collection or animal behavior tests. Official BDS page returned HTTP 503 on the testing computer. Actual Minecraft runtime and rates are unverified. Preview pictures show source layouts and form payloads; they are not gameplay screenshots.

## References
- [Mojang Guide to Redstone](https://learn.microsoft.com/en-us/minecraft/creator/documents/redstoneguide?view=minecraft-bedrock-stable)
- [Minecraft hopper overview](https://www.minecraft.net/en-us/article/hopper)
- [Minecraft piston overview](https://www.minecraft.net/pt-pt/article/sticky-piston)
- [Official vanilla block states](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/vanillalistingsreference/blocks)
- [Native smooth-font UI sample](https://github.com/Mojang/bedrock-samples/blob/main/resource_pack/ui/library_modal_screen.json)
- [Stable system.runJob](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/system?view=minecraft-bedrock-stable)

All new plans, scripts and art are authored for Farmwright. The user's own Reforge UI base and native item-art references are retained; no third-party add-on files copied.

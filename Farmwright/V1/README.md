# Farmwright | Instant Farms V1

A completely separate, original Minecraft Bedrock add-on. All blueprint geometry, script code, crafting logic, block artwork and simulated preview artwork were authored for this project. No existing add-on files or structures are bundled. Ingredient buttons reference Minecraft's existing native texture paths, with original fallback badges.

## Craft the Farm Crafter

Use a crafting table:

| Copper | Iron | Copper |
|---|---|---|
| Redstone | Crafting table | Redstone |
| Copper | Iron | Copper |

Hold the Farm Crafter and use/interact. Browse categories, search any farm, filter by tier and craftable-only, select a blueprint, inspect the exact ingredient quantities and craft the capsule. The crafter is reusable. Survival deducts the actual structure materials and a tier-scaled machinery cost. Creative mode can make capsules without consuming materials. The craftable capsule is a normal placeable block.

Place its front corner on a clear, loaded site facing the desired direction; the farm extends forward from the corner and rotates with the player's placement yaw. Stand outside its footprint. Irrigation requires solid ground below water-level cells. The script verifies every planned state and the entire clear envelope before building. If blocked, the capsule remains and can be interacted with to retry or mined to retrieve it. If a construction rollback is incomplete, a recovery lock prevents duplicate deployment. Do not reuse a damaged site until checked.

## Farm modes

- **29 Auto harvest:** real naturally grown mature crops, vertical stems, fruit, mushrooms, water/lava-produced cobblestone or basalt, and honey from filled hives with empty bottles. Growth and resource formation are Minecraft's own mechanics. No artificial hourly resource printing. Storage must have room. Core interaction pauses or resumes harvesting.
- **2 Vanilla automation:** hopper-fed composter; chicken egg collector (bring adult chickens).
- **16 Setup / manual:** timber groves, cocoa trellis, livestock/fishing sites, dripstone lava collectors, natural mob chamber, iron village workshop, gold portal courtyard, piglin barter hall and Enderman platform. These require natural growth, supplied creatures, appropriate spawning conditions or manual work. The iron village workshop is the living/workstation framework; it does NOT include a completed automatic iron farm, villagers, beds or a golem capture platform. The gold portal must be ignited, and mob farming depends on difficulty and natural spawns.

The add-on has 47 distinct capsule IDs and corresponding placed controllers, each with an original isometric blueprint thumbnail. There are standard and estate variants with different material costs and plot counts. Crops harvest only mature plants; empty/broken/full collection chests halt output. The system never forces loaded chunks, global scans, or spawns synthetic mobs. The bounded controller checks up to 16 targets and harvests at most 4 per scheduled tick. Only applicable cores tick; manual and vanilla machines do not run harvesting loops.

The in-game menus use native Bedrock forms with visual ingredient icons and no global server_form override, reducing compatibility conflicts with Reforge and other resource packs. Native clients control the exact presentation.

## Test and import

Import Farmwright_V1.mcaddon, enable both its BP and RP on a disposable world (Bedrock 1.21.90+ / Script API 2.0.0; identifier checks use the official 26.70 vanilla data). On mobile, hold the Farm Crafter and tap the interaction button or use it on a block. For a creative test use `/give @s farmwright:crafter` and `/give @s farmwright:capsule_wheat`. Survival users craft the item with the recipe above. Site size includes growth clearance, not merely the physical blocks. Allow normal Minecraft random ticks and loaded chunks.

Start with Wheat Garden: place on flat terrain, confirm the farm builds, let the crops grow, inspect the collection chest, pause and resume via the controller. Place another capsule on an obstructed site; it must remain unbuilt. Test the original capsule drop on breaking, then retry at a clear site. Full chest should leave mature crop intact. In separate disposable areas test water containment, plant growth, hopper direction, kelp, basalt, honey with supplied bees and bottles, and specialist setup conditions. Never use a valuable world as the first test.

## Research references (ideas, not files)

- [EndXenoc MCPE, Insta Farm Addon V5.0](https://www.youtube.com/watch?v=nL2PoovRfMw): public video description and chapter list cover craftable instant crops, forestry, machines and mob farm concepts.
- [ابوقیمز — طريقة بناء فارم حديد أوتوماتيكية في ماين كرافت بدروك](https://www.youtube.com/watch?v=dnVBAwgoPN4): Arabic video description describing the iron-farm goal. No video file or structure copied.
- [Arabic-language automatic farm guide](https://fermocube.com/ar/index.html): broad crop, animal, and collection ideas.
- [Mojang/Microsoft custom components](https://learn.microsoft.com/en-us/minecraft/creator/documents/customcomponents), [block tick component](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/blockreference/examples/blockcomponents/minecraftblock_tick?view=minecraft-bedrock-stable), [dimension APIs](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/dimension?view=minecraft-bedrock-stable): implementation documentation. Official vanilla-data declarations validate vanilla identifiers and state names.

These references were inspected through accessible descriptions and documentation, not represented as watched full videos. All test evidence is static or simulated. Actual Minecraft client operation, growth rate, visual rendering, and advanced machine mechanics still require device testing. Preview images are stylized illustrations of the actual blueprint coordinates or source-payload native-form approximations, NOT gameplay screenshots.

## Reproduce
Python 3 + Pillow; Node.js with `@minecraft/server@2.0.0 @minecraft/server-ui@2.0.0 @minecraft/vanilla-data@1.26.70 typescript`.
Run `python generate_blueprints.py`, `python generate_packs.py`, `node tests/engine.test.mjs`, `node tests/integration.test.mjs`, `python build.py`. The material_icons.js native references are generated from the user's existing native icon mapping and official Bedrock sample texture paths. No native art binaries are included in the add-on or source bundle.

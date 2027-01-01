# Farmwright V2 | Blueprint Atelier

**77 original farm blueprints:** 38 automatic harvesters, 3 vanilla machines, 36 setup/manual facilities. Includes 30 additional blueprints over V1, with crop estates, glow berries, twisting vines, snow, forestry, villager breeding lodge, two-storey monster chamber, husbandry, dripstone water and a two-furnace smelting bank. These are actual block plans, not prefab files copied from another add-on.

## Craft and build

Craft the reusable Farm Crafter with 4 copper ingots, 2 iron ingots, 2 redstone and one crafting table:

| Copper | Iron | Copper |
|---|---|---|
| Redstone | Crafting table | Redstone |
| Copper | Iron | Copper |

Use the item to open the Blueprint Atelier immediately. Search by farm/output/resource, filter by category, tier, automation type or available materials. Select a structure, inspect paginated visual material costs and details, and press the large Craft capsule tile. Survival uses the actual structure resources and tier machinery surcharge; Creative does not consume resources. No named/custom-data material stacks are consumed.

Place the capsule at the front corner of a flat, clear site, facing the desired direction. Stand outside the construction envelope; allow the complete footprint and growth clearance. Failed preflight retains the capsule, and verified build rollback restores it. The controller is a real block that can pause/resume applicable harvesters.

## UI compatibility

Farmwright V2 has an actual scoped Bedrock JSON UI, with a split catalog/control rail, 256px isometric original previews, material checkout and farm controls. Native modal input, scrolling and touch mappings remain native. Reforge V35's existing UI definitions are preserved byte-equivalently except the vanilla fallback router now excludes Farmwright titles. If both packs are active, put Farmwright above Reforge V35 in the resource pack order. Other addons that replace server_form.json may conflict. Exact Android client appearance remains unverified.

## Farming modes

38 automatic facilities harvest actual mature crops or formed resources, with a maximum of four per controller tick. Auto-harvesters only run while loaded; growth uses real vanilla mechanics. Natural spawn/farming conditions still apply. Glow berry vines preserve the plant, and snow collection needs an actual snow golem in a suitable biome. 3 vanilla machines: hopper-fed compost, egg collection and a two-furnace bank with input, fuel and output hoppers/chests. 36 setup or manual templates require actual player inputs, animals, or appropriate dimensions/difficulty. Advanced mob facilities are not guaranteed fully automatic: iron workshop is a foundation, gold portal needs ignition, breeder requires real villagers/beds/food, and monster tower is natural spawn/manual kills, not a guaranteed creeper-only farm.

## Install and test

Import the addon and activate both packs. Version 2 retains V1 pack UUIDs and block identifiers. Use a fresh disposable world first; the QA world includes exact V2 byte payload and supplies a crafter plus three capsules in creative mode. In normal creative tests use /give @s farmwright:crafter and /give @s farmwright:capsule_wheat. Confirm construction, blocked-site safety, growth, chest output, pausing, search/filter, and exact material deduction in survival.

Automated tests validate official Bedrock 26.70 identifiers and Script API stable 2.0.0 declarations, 308 rotated blueprint builds, 292 simulated harvest paths, 77 rollback injections, native form entry-point mock flows and 54 indexed layout variants. Actual Bedrock client rendering, natural growth, mob behavior and throughput are not verified. Previews render source payload/geometry, not gameplay.

## Video research

- [KioKio, long English Bedrock farm tutorial (1:45:09)](https://youtu.be/DN1gqIGpglA): player opened but buffered on black. Transcript examined at 51:03–51:58 (water/crop collection), 1:18:42–1:24:20 (shearing/grass mechanics), 1:34:31–1:35:57 (cane harvest), and 1:37:54–1:39:15 (separate smelter input, fuel and output, correct hopper orientation).
- [Yuta, Arabic guide (28 minutes)](https://www.youtube.com/watch?v=THDsfa_Fuug): player opened but buffered. Arabic timecoded transcript examined at 8:00–9:03 (villager breeding and beds), 10:29–12:34 (iron village; creator flags outdated design), 18:11–21:22 (multi-level spawning facility), 22:05–25:15 (existing blaze spawner required), 26:20–27:58 (cane automation).
- [Microsoft Bedrock custom components](https://learn.microsoft.com/en-us/minecraft/creator/documents/customcomponents), [block tick component](https://learn.microsoft.com/en-us/minecraft/creator/reference/content/blockreference/examples/blockcomponents/minecraftblock_tick?view=minecraft-bedrock-stable).

The actual players were opened; continuous playback could not be verified. Transcripts and timestamped thumbnail were accessible. No third-party addon geometry, textures, or scripts were copied. Farmwright includes the user's own Reforge UI base for compatibility and preferred font pages.

## Reproduce

Python 3 + Pillow, Node.js with @minecraft/server@2.0.0 @minecraft/server-ui@2.0.0 @minecraft/vanilla-data@1.26.70 typescript. Run generate_blueprints.py, generate_packs.py, build_farm_ui.py, the engine and integration tests, tests/ui_layout_test.py, render_v2.py and build.py. QA_build.py optionally uses the prior blank licensed QA fixture.

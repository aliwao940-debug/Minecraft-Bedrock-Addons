# Farmwright V8 — Native Redstone Edition
A clean production architecture: scripts only construct and stock farms once, handle crafting and display UI. No production tick callback, watchdog, temporary redstone power block, scripted harvesting, scripted replanting, or generated output. Legacy V1–V7 controllers remain registered but their scripted production is disabled; craft/place a new native V8 farm rather than assuming old layouts convert.

26 designs: 13 standard plus 13 industrial. Six redstone farm families (cane, bamboo, pumpkin, melon, wool, honeycomb), three passive vanilla families (cactus, egg, mob), four villager AI families (wheat, carrots, potatoes, beetroot). Villager farming is not redstone, and needs normal work schedules, beds and mob griefing. Farmer inventory is stocked once from paid ingredients. Nether wart is not included because vanilla cannot automatically replant it; do not market semi-automatic harvest as fully automatic.

Native circuits:
* Cane/bamboo: observer faces upper stalk; rear dust bus lies on solid block beside each piston. Industrial: 128 real pistons and observers, native lamp indicators, 16 hopper banks.
* Pumpkin/melon: physical two-hopper clocks, comparators, opposing sticky pistons, moving redstone block, observer output and native downward-piston bus. Industrial: 96 stations and 12 independent clocks/banks.
* Wool: grass-facing observer, powered block/dust and shears dispenser; 48 industrial cells.
* Honeycomb: hive comparator, five dust attenuation cells, native repeater with separate return line to dispenser. 12 industrial hives.
* Cactus/egg/mob: ordinary passive vanilla behavior, not marketed as redstone.

Combined disposable test world has both Reforge V35 and Farmwright V8. On first join a standalone vanilla sugar cane demonstrator is assembled just outside the hub, and native farm blocks are given for testing. The demonstrator consists of ordinary Minecraft blocks and hopper minecarts only; its operation does not require either add-on after construction. Bone meal one cane stalk to examine the observer/piston signal. Actual engine propagation and collection require in-game testing; no measured output rates or gameplay screenshots are claimed. Larger industrial structures need loaded clear space and sufficient materials, link nearby supply chests as needed.

References: Microsoft Learn official Redstone Guide https://learn.microsoft.com/en-us/minecraft/creator/documents/redstoneguide ; official vanilla villager_v2 entity definition https://learn.microsoft.com/en-us/minecraft/creator/reference/source/vanillabehaviorpack_snippets/entities/villager_v2 .

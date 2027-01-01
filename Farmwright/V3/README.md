# Farmwright V3 | Grand Farm Atelier

91 original, craftable, placeable farm blueprints: **47 automatic harvesters, 5 vanilla machines, 39 setup/manual facilities**. The compact V2 farms are preserved by ID, with 14 new Grand-tier complexes.

## Major new facilities

| Facility | Scale |
|---|---|
| Royal Agricultural Campus | 41×35, six districts, 2,937 blocks, 784 harvest points |
| Grand Processing Campus | 41×29, 2,082 blocks, 24 furnace columns and 8 compost columns |
| Three-Level Monster Bastion | 23×23, three dark spawn levels and exterior access |
| Grand Harvest Conservatory | 25×25, four irrigated crop wings |
| Royal Terraced Grain Estate | Two crop levels with irrigation, service routes and steps |
| Sugarcane Aqueduct Works | 29×21 irrigation network |
| Imperial Bamboo District | Tall crop quadrants and raised viewing deck |
| Nether Wart Citadel | Nether-safe, soul-sand production wings |
| Suncrest Fruit Plantation | Mixed pumpkin/melon fruit pads and canals |
| Aquatic Kelp Complex | Two sealed tanks and automatic upper-segment harvest |
| Golden Apiary Conservatory | Twelve hives and flower gardens; real bees required |
| Four-Paddock Livestock Estate | Four independent pens and feed lanes |
| Industrial Smelting Foundry | 16 independent input, fuel and output stations |
| Village Nursery Manor | Three covered nursery halls, accessible bed spaces |

Automatic farms harvest actual grown resources. Vanilla machines need real materials and fuel. Setup/manual farms require animals, villagers, natural spawns and/or manual work; the monster bastion is not a guaranteed mob-specific kill machine and the village manor is not an automatic iron farm.

## Craft + build

Craft the reusable Farm Crafter with four copper, two iron, two redstone and one crafting table:
Copper / Iron / Copper
Redstone / Crafting table / Redstone
Copper / Iron / Copper

Use the item to open the four-card visual atelier. Search by farm/material/output; filter by category, Grand tier, automation method or craftability. Materials use native item icons and a shown exact price. Select a blueprint, inspect construction details, and craft the capsule. Survival supplies real materials and tier-based machinery cost; Creative does not consume materials.

**Bulk supply:** for a Grand recipe that needs more than your backpack, target an ordinary vanilla chest within six blocks while holding the Farm Crafter. Open the Atelier → Supply → Link targeted chest. Both inventories are displayed in the material totals and ordinary ingredients may be consumed from both. The capsule always goes into your backpack. Unlink to use only backpack materials; link applies to the current form session. Named/locked/enchanted/custom-data items are not consumed. A stale/missing chest fails safely.

Place the capsule on the front corner of a flat, clear site, facing the direction the farm should extend. For Grand farms stay nearby but outside the whole footprint. Allow every chunk to load. Larger construction uses stable Script API system.runJob: preflight checks across yields, then structural and deferred plant/fluid assembly. Active site actions are blocked; changed cells fail safely. Verified rollback restores capsule; incomplete rollback marks a recovery lock with no capsule drop (avoid duplicating or reusing a damaged site). If the world is exited mid-assembly the lock remains; inspect the incomplete site rather than assuming construction finished. Never test first on a valued save.

Grand auto farms scan at most 48 crop points and harvest up to eight per scheduled tick; compact farms use 16/4. No global tick scans, resource printing or forced chunks. Actual throughput depends on loaded areas, natural growth and storage.

## Combined test world

Import Reforge_V35_Farmwright_V3_Combined_Test_World.mcworld. It contains unchanged exact Reforge V35 and Farmwright V3 packs, with a separate disposable startup helper. First spawn prepares a left-side Reforge Recycler Table, right-side supply chest, a damaged diamond sword, Farm Crafter and six farm capsules including the Royal Agricultural Campus. It starts in Survival. Recycle the sword, then use the crafter, try search and linking the chest. For a giant capsule, walk **at least 50 blocks from the hub**, stand outside the footprint, place on clear ground, let all chunks load and wait until completion. Try a blocked site and a fully loaded chest separately.

Keep Farmwright RP above Reforge V35 RP in the active list; Farmwright's shared server-form router retains Reforge V35's exact title-gated layouts. Third-party global UI overrides may conflict. Reforge's scripts and layouts are unchanged in this combined release. The world is a blank flat fixture with a scripted guaranteed-in-source setup path, not an already-played save or a claim of in-game execution.

## Verification and references

Official Minecraft Bedrock 26.70 identifiers and stable 2.0.0 Script API declarations checked. All 91 blueprint specifications and 364 rotated builds, 364 simulated mature/source harvest scenarios, 91 compact/synchronous rollback injections, 56 staged grand rotations, 14 staged rollbacks, supply chest transaction tests, native form entrypoint mocks and 46 indexed UI layouts passed. All bundled production bytes in the combined test world verified against the two addon archives.

Actual Android/Minecraft gameplay, native rendering, fluid propagation, natural farm rates and real performance remain unverified. UI previews are source-payload/geometry renders, not gameplay. Grand catalog previews use exact placed-block coordinates and stylized original isometric art.

[Official system.runJob documentation](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/system?view=minecraft-bedrock-stable)
[Script performance guide](https://learn.microsoft.com/en-us/minecraft/creator/documents/scripting/script-performance?view=minecraft-bedrock-stable)
[Minecraft resource-pack order](https://help.minecraft.net/hc/en-us/articles/40080080733069-Reorganize-os-Add-ons-para-corrigir-problemas-de-pacotes-de-recursos-e-comportamento)

Research from V2: English KioKio (1:45) and Arabic Yuta (28 min) official YouTube timecoded transcripts were accessible while actual video playback buffered. No third-party add-on structures/files copied. The V3 grand facilities are original authored plans. Preferred Noto font and the user's own Reforge UI base retained for compatibility.

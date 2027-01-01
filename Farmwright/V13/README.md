# Farmwright V13 — Survey & Integrated Machines

Original Bedrock add-on, informed by the privately supplied Insta Farm V4.0 by EndXenoc (2021). No reference structures, files, code or art are redistributed. The reference's placement model used facing-aware custom blocks, a reserved footprint and native structure loads; V13 implements that idea using the stable modern Bedrock API without old destructive fill/marker commands.

## Universal architecture

* All 46 active farm blocks (23 families, Standard/Industrial) persist their facing direction as a block state.
* Normal place builds once, centered in front, with the actual chest aligned to the centerline. Sneak-place surveys with temporary per-player non-mutating particles; sneak-tap rotates the pending blueprint; tap normally builds. A blocked survey does not consume the farm block, erase scenery or overwrite another build.
* The entire rotated volume is checked in one native query. A native structure loads once; the outside capsule becomes air only when the foundation and physical chest exist. No block-by-block loading, no duplicate farm block on partial failure.
* All structures use twin independent hopper feed paths into opposite sides of one physical output chest. The material price reflects the actual physical structure and paid starter contents.
* One-time paid actor setup yields after batches of eight, initializes adult villagers/animals using events checked against official Mojang 1.26.70.3 entity definitions, and isolates individual failures. The post-build read-only phone check samples at most 80 component entries. No farm-production tick loop, no fabricated materials, no bank/controller UI.
* Original pre-rotated native MCSTRUCTURE files keep palette states, initial inventories, redstone and collection directions intact. Existing deployed older buildings are left untouched.

## Five additional specialist families

- Twisting and Weeping Vines: vertical native harvest racks, retained roots and observer/piston circuits. Ordinary vanilla drop probabilities apply; safe Overworld/Nether dimensions.
- Gold: single dry Nether-wastes magma/turtle-egg lure gravity tower; natural zombified piglin spawning and fall damage. No portal ticking or scripted yield. Requires suitable biome, mob griefing and spawn conditions.
- Enderman: dedicated End platform, named endermite cart lure and dry fall shaft; End only, must place far from competing spawn surfaces.
- Piglin Bartering: real slow hopper-comparator clock supplies gold through droppers to named adult piglins, native loot collection. Nether only; refill the actual gold droppers.
- Fully automatic tree replanting or stone mining is not represented as a vanilla automatic machine: the reference's tree/stone variants use mechanics requiring additional setup/manual input or nonportable techniques.

All other previously released integrated machinery remains present, upgraded with dual collector feeds and modern placement. Quantities are configured physical plant/station capacity, never measured output/hour.

## Test world

Independent disposable version V13 has both exact Farmwright packs embedded, all 46 finished farm blocks, exact cane material price, six supply/sample chests, one native cane demo, and optional vanilla dimension portals. No Reforge dependency. The Nether/End farms still require suitable natural terrain. Import the fresh world, not an existing V12 world.

## Sources and validation

Install pinned npm packages; run `python generate_blueprints.py`, `python generate_packs.py` (preserve inactive prior block definitions), `node compile_structures.mjs`, then `python model_covers.py`, `python render_models.py 4096`, `python build_farm_ui.py` if geometry changes, `python render_v8.py`, `python render_facilities.py`, `python render_survey.py`, and `python build.py`. The source archive includes all generators/tests and the exact matching pack files if size permits; the native mcaddon always contains the complete BP/RP. `QA_build.py` rebuilds the lab with the prior standalone world as base and the V13 addon. All model masters are 4096×4096; lower native UI sizes keep mobile RAM reasonable.

Microsoft stable API reference: https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server/blockcomponentplayerplacebeforeevent?view=minecraft-bedrock-stable and https://learn.microsoft.com/en-us/minecraft/creator/documents/structureblockstutorial?view=minecraft-bedrock-stable ; official vanilla events: https://github.com/Mojang/bedrock-samples/tree/v1.26.70.3/behavior_pack/entities .

Offline NBT, declarations, mock deployment, UI, topology, source-model render, and archive tests verify the packaged design. They do not establish in-game production, native AI pathfinding, mobile render fidelity, or redstone timings.

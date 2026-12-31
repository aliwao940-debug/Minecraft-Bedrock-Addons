# Reforge V34 — Foundry

An actual layout overhaul of the Bedrock Recycler Table, not a palette-only revision.

- **Artifact workbench:** permanent command rail (Search, Clear, Recipes, Settings, Close), separate inventory shelf, adaptive presentation for one, two, three or up to eight products. Single items have a large showcase. Only recyclable, eligible inventory groups are displayed. Counts and page state remain visible.
- **Recipe catalog:** matching command rail, adaptive artifact bays, Search and Craft Table, fixed page controls and Back. The previous 1,818 reverse routes across 1,042 products are retained; unknown add-on recipes need registration.
- **Material transfer:** chamfered, separated input and recovery bays, physical direction graphic, signed quantities and enlarged 3D-derived product imagery. Cancel and Recycle are separate native actions; successful recycling exits to gameplay.
- **Preferences:** large bilingual language selector and a separate six-option control panel with full-width return button. The exact Arabic Chat V14 font assets from V32 are preserved.
- **Craft guide:** crafting input grid and large dimensional Recycler Table output, with a new 4096 × 4096 native-texel master derived from the custom block's front, side and top.
- **Performance / safety:** count-specific route gates, same 418 native indexed controls, direct inventory scan cache, transactional preflight and rollback, same pack IDs. Runtime artwork derives from V33's full 4K masters, plus the new table tile. The estimated summed RGBA texture footprint is 139,644,160 bytes; this is not measured device memory. No 4K catalog assets are loaded into the game.
- Vanilla recipe coverage is unchanged, including unsupported cases where an exact reversible recipe or hidden contents cannot be established. No invented recovery routes.

## Previews and downloads

All previews are source-rendered based on captured actual form payloads, layout coordinates and packaged textures. Native typography/keyboard/input details are approximated; they are not live Minecraft screenshots.

- [Add-on](Reforge_V34.mcaddon)
- [Disposable test world](Reforge_V34_QA_World.mcworld)
- [Source bundle](Reforge_V34_Source.zip)
- [All seven preview sheets](Reforge_V34_All_Previews.zip)
- [Workbench](V34_Foundry_Workbench.jpg)
- [Recovery](V34_Recovery_Flow.jpg)
- [Recipe catalog](V34_Recipe_Catalog.jpg)
- [Settings](V34_Settings.jpg)
- [Arabic](V34_Arabic_Recovery.jpg)
- [Search](V34_Search.jpg)
- [Craft guide & journal](V34_Crafting_Journal.jpg)
- [New 4K Recycler Table master](V34_Recycler_Table_4K.png)
- [V33 4K catalog archives (unchanged)](../V33/Masters)
- [Automated test report](V34_Test_Report.txt)

No client runtime was available during this build. The included independent QA fixture contains the exact V34 pack bytes and preserves the original disposable world layout.

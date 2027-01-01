# Reforge V35 — Foundry refinement

V34's approved Foundry screen layout is retained. This is a reliability and readability revision, not a redesign.

- Refresh replaces Clear when the search is empty; it rebuilds the current inventory view without affecting any items. Active searches still have Clear and cached page/filter navigation remains fast.
- All 15 valid input/refund splits for 2–6 material cards now use separate exact input and recovery chambers. The same shared fixed footer is used with a second distinct route marker; no independent OR gates or duplicate indexes. Recipes with additional inputs, such as four empty bottles for a honey block, now display the real cost separately.
- Dense item cards have more caption space, partial card rows are centered, and long item captions are bounded after localization. Quantities are never truncated. Unmapped/custom items and tags get identifying captions even if general captions are off. Recovery journal rows have more height and bounded summaries; original receipts remain intact.
- Long query labels are shortened only for display, not search. A read-only recipe browser no longer claims zero items available when choosing an original route.
- Busy forms retry with bounded backoff and provide a useful message if still busy. Invalid selections fail closed. The original table presence, source fingerprint, transactional commit and rollback checks remain intact.
- English/Arabic selection, exact V14 font bytes, original 4K-derived models, the custom 4K Recycler Table master, 1,818 recipe routes and pack UUIDs are retained.
- Layout verification checked all split, count and footer combinations. Additional native-form mocks test explicit refresh after a source change, exhausted busy forms, out-of-range selections, long Unicode captions and the real honey-block refund.
- The estimated summed RGBA texture footprint is unchanged from V34 (139,644,160 bytes); actual mobile frame time is not measured. The 468 indexed controls are gated so only the relevant layout is visible. See Microsoft Learn: [form cancellation reasons](https://learn.microsoft.com/en-us/minecraft/creator/scriptapi/minecraft/server-ui/formcancelationreason?view=minecraft-bedrock-stable) and [resource usage](https://learn.microsoft.com/minecraft/creator/documents/practices/improvingperformanceandresourceusage?view=minecraft-bedrock-stable).

**Downloads:** [add-on](Reforge_V35.mcaddon), [disposable test world](Reforge_V35_QA_World.mcworld), [source](Reforge_V35_Source.zip), [test report](V35_Test_Report.txt), [all preview sheets](Reforge_V35_All_Previews.zip).

Preview images use actual packaged JSON coordinates, textures and captured script form payloads, with simulated fonts and native inputs. Minecraft client runtime is not verified. The V34 4K model archive and station art remain unchanged.

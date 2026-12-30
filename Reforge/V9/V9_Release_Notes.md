# Reforge V9 — Smart Fit

Upgrade from V8, preserving the Recycler Table, its physical block identifier, recipe keys, pack/module identifiers, history, saved credits, statistics, preferences, protection vault and prior features.

## Engine improvements
- Large mixed refunds build a single index of eligible ingredient slots, instead of repeatedly searching every slot for each ingredient. The index maintains the original slot order. One/two-ingredient transactions still use a lazy scan with immediate exit; empty output locations are found using a single advancing cursor.
- Eight-product benchmark: 276 → 108 item identifier reads (60.9% fewer), unchanged 24 stack clones and identical output slot layout. Common single-ingredient benchmark: 11 → 10 reads. These are deterministic code-level measurements, not Android FPS.
- 2,000 randomized V8 comparisons yielded 1,403 identical successful plans and 597 matching rejection outcomes. Existing 32,784 deterministic regression scenarios remain unchanged.
- Queue statuses are calculated once per displayed refresh. The material lab does not fingerprint inventory groups just to show read-only totals; only displayed actionable rows are captured.

## Smart Fit
- If a single recovery cannot fit or lacks required secondary ingredients, choose **Find largest fitting quantity**. The exact largest quantity at/below the requested amount is found using conservative capacity bounds, saved credits and recipe batch math. The adjusted count and ingredients are shown for a separate confirmation.
- If the full quick batch does not fit, choose **Suggest fitting batch**. The deterministic two-pass greedy planner suggests an actually feasible subset, not a guaranteed maximum combination. Omitted product slots are reserved: they cannot be used as secondary costs or output destinations. Preview lists included, returned, required, and omitted items.
- The planner works on snapshots, yields during longer calculations, and does not modify inventory. Revalidates source fingerprints, recipe identity, saved credits, protected item types, reserved slots and actual placed table before a synchronous commit.
- New **Material goal mode** in the material finder: choose a desired returned ingredient and quantity, then calculate the minimum number of eligible source items required, taking existing credits into account. If the inventory cannot fit the request, the normal Smart Fit prompt appears. Final preview always shows actual quantities.

No new background scan or automatic item consumption. No new experimental dependencies. 983 indexed items, 1,720 route definitions, and 1,466 icon mappings retained; unknown third-party recipes still require integration.

## Testing
Automated code checks, stable Script API declarations, differential comparison with exact V8 engine, 1,600 exhaustive-oracle maximum quantity cases, 12,480 material-goal checks, and mock form flows passed. Minecraft runtime and actual mobile performance remain unverified. A separate QA world with exact V9 packs and the independent damaged-sword refund fixture is available for in-game testing.

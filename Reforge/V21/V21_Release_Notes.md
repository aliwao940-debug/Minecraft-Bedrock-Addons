# Reforge V21 — UI efficiency
- The approved main dashboard and visual confirmation remain unchanged. No added dashboard clutter.
- Factored shared inventory/recipe/protection workbench into one status/header, item panels and indexed navigation panels. Sidebar uses 70 rather than 147 explicitly indexed controls (52% reduction); all UI indexed controls 639→562. UI JSON is 6.7% smaller, retaining exactly the same visible geometry, indexes and verified native-button mechanism. These are source metrics, not Minecraft FPS measurements.
- Protection vault now uses the same fixed search/filter rail, six larger sprite cards, explicit locked/unlocked status, and paged item selection. Search and locked-only filter remain built in.
- Original material selection now shows six larger cards, searchable material names, explicit mixed-ingredient selection and persistent page controls. Simple alternative recipes are visual cards; complex recipes retain their full ingredient list to avoid hiding information.
- Dashboard and protection listing skip unnecessary modified-item inspection; quantity and search labels are shorter.
- V20 audited inventory engine, fit planner, catalog and item sprite table remain byte-identical. Existing pack UUIDs and saved data remain intact.
- All automated suites passed, including 63 sidebar combinations, protection paging/search and material-search recovery. V21 gameplay performance and rendering have not been tested on an actual client. Preview visualizes source geometry with native sprite paths, not a gameplay screenshot.

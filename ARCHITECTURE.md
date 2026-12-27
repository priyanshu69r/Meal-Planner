# How a week is put together

The first screen works in a fresh browser. The recipes and calculation rules ship with the app, so a visitor can try a full week before deciding whether to save it online.

```mermaid
flowchart TD
  A[React settings and food exclusions] --> B[Planner]
  C[Recipe and nutrient catalogue] --> B
  B --> D[Seven days of meals]
  D --> E[Daily totals and grocery list]
  D --> F[Browser storage]
  D --> G[Manual save or load]
  H[Supabase Auth] --> G
  G <--> I[Postgres meal_plans]
```

## Follow a lunch swap

1. On the live branch, `src/Exclusions.jsx` passes the selected foods to `src/src/App.jsx`. The component keeps the profile and the current week together.
2. `menu()` in `src/food.mjs` builds the choices for each meal. For example, excluding peanuts also removes recipes containing peanut butter. The planner checks keto sides separately because those can be added when portions are scaled.
3. `generate()` in `src/planner.mjs` picks indices into those choices. `swap()` changes one slot. Lunch and dinner share a menu, so a lunch swap skips the current dinner when alternatives exist.
4. `plan()` scales breakfast, lunch, snack and dinner to 25%, 32%, 13% and 30% of the estimated daily target. It adds up the rounded ingredient weights again after a swap. This is why changing Tuesday’s lunch also changes the shopping list.

## Data model

| Field | Meaning |
| --- | --- |
| `meal_plans.user_id` | UUID primary key referencing `auth.users.id`. Deleting the account cascades to its plan. |
| `meal_plans.snapshot` | JSONB value limited to 8,192 bytes. Contains the profile, week and rotation offset. |
| `profile` | Diet, goal, age, sex, height, weight, activity level and optional excluded foods. |
| `week` | Seven rows of four menu indices in breakfast, lunch, snack and dinner order. |
| `offset` | Rotation used when shuffling the menu. |

The browser keeps the same state under `meal-planner.week.v1`. Totals and groceries are calculated when the week is displayed. They aren’t stored as separate records.

## Account access

The app uses the Supabase client directly. In `src/Cloud.jsx`, account actions call `signUp`, `signInWithPassword` and `signOut`. The table operations use `upsert`, `select` with `maybeSingle`, and `delete` on `meal_plans`. There is no custom API server.

The migration limits table access to authenticated users. The row policy checks that the signed-in user ID matches the row on both reads and writes. A cloud save replaces the previous snapshot. Loading replaces the local copy. Signing out leaves local data on the device.

## Trade-offs

- **Small saves, fragile recipe references.** Menu indices keep the stored week small. Reordering recipes can make an old week point to a different dish. Stable recipe IDs and a catalogue version would make future edits safer.
- **One week per account.** This keeps saving simple. Two devices can overwrite each other’s changes. A revision number would help detect conflicts.
- **Fixed recipes.** The same inputs are easy to test. Strict exclusions can leave very few dishes, so the planner may repeat meals or ask the user to relax a preference.

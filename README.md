# Meal Planner

A browser-based weekly planner built with React and Vite. The first screen shows an example. Set a dietary preference, fitness goal, age, sex, height, weight and activity level, then choose **Generate week**.

- Choose vegetarian (dairy allowed), non-vegetarian, eggetarian (eggs and dairy), keto (includes animal products) or vegan.
- Browse breakfast, lunch, a snack and dinner for each day. Open any meal to see ingredients, gram weights and preparation tips. Swap one meal or shuffle the whole week.
- Open **Grocery list** for combined quantities and a printable checklist. Check marks are temporary. Weights for grains, legumes, meat, seafood and eggs refer to cooked food. Oats, nuts and seeds use dry weights.
- The profile and generated menu are saved in local browser storage when you generate or modify a plan. **Reset local plan** removes the saved plan.

## Run locally

Use Node.js 20 or 22 and npm. Run `npm install`, then `npm start`. Run `npm test` for planner checks and `npm run build` to produce a static site in `dist/`. Use `npm run preview` to inspect it locally.

## Estimates and limitations

The original Mifflin–St Jeor calculation and activity multipliers estimate maintenance energy. The original goal presets adjust daily calories by 0 for maintenance, −500 for weight loss, −400 for cutting, +500 for weight gain or bulking, and +200 for lean gain or muscle building. Goals change portions. They do not predict results.

The app supports adult profiles with estimated targets between 1,200 and 4,500 kcal. These are software limits. Nutrients in `src/food.mjs` are approximate values per 100 g. Calories use 4 kcal per gram of protein and net carbs and 9 per gram of fat. Ingredient rounding can shift totals. Keto menus aim for under 50 g estimated net carbs per day and may include extra macadamias. Ketosis is not guaranteed.

This is a planning example for adults. It does not assess individual medical needs or screen for allergens. Check labels, use unsweetened products and choose ingredients suitable for your diet, including vegetarian cheeses and plant-based breads as needed.

## Optional private cloud storage

Apply the migration in `supabase/migrations` to a Supabase project with email/password authentication. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in Vercel or an untracked local environment file before building. Never use a service-role key. Configure the production site URL in Supabase Authentication → URL Configuration for email confirmation redirects.

Open **Save across devices** in the settings area. Create an account, confirm your email and sign in. **Save week** replaces your one cloud snapshot, including profile details. **Load week** replaces the device copy. Use **Delete cloud copy** to remove the remote snapshot. Signing out leaves the browser copy in place. Use **Reset local plan** to clear it on shared devices.

## Ingredient preferences

Choose **Exclude foods**, search or browse the list, then **Apply to week**. This regenerates the week and its grocery list. The exclusions stay active for meal swaps, shuffles, profile edits and saved weeks. Selecting peanuts also excludes peanut butter. Use **Clear all** and apply to remove filters. When no menu is possible, the current week remains unchanged. Filters use listed ingredients only. Check labels and possible cross-contact separately for allergies.

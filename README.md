# Meal Planner

[Try the live planner](https://meal-planner-eta-navy.vercel.app) · [How it works](ARCHITECTURE.md)

Say you want a vegetarian meal plan but don’t eat paneer. On the live site, choose **Exclude foods**, select paneer and apply it to the week. Swap Tuesday’s lunch, then open the grocery list. Paneer should stay off the list, even after the swap.

The [ingredient filters and illustrated dashboard](https://github.com/priyanshu69r/Meal-Planner/pull/2) are on the live site. To run that version locally, use the branch in the setup steps below.

## Run locally

Use Node.js 22 and npm. Guest mode works without a Supabase account or an environment file.

```sh
git clone https://github.com/priyanshu69r/Meal-Planner.git
cd Meal-Planner
git switch feature/ingredient-filters
npm install
npm start
```

Open the local address Vite prints. Run `npm test` for the planner tests. Run `npm run build` followed by `npm run preview` to check the production build.

## Test logins and cloud setup

**Guest demo** — Open the site and use the sample profile. No sign-in is required to generate a week, swap dishes or print a grocery list.

**Account testing** — There’s no shared password. On your own Supabase instance, create a test user through **Save across devices**, confirm the email and sign in. Save a week, change a meal, then load the saved week. The original meal should return. Sign out and use **Reset local plan** on a shared device.

To enable accounts locally:

1. Create a Supabase project with email and password authentication. Run the [migration](supabase/migrations/20261225105859_private_meal_plans.sql) in its SQL editor.
2. Copy [.env.example](.env.example) to `.env.local`. Fill in the project URL and publishable key. Never use a service-role key in the browser.
3. Allow the local Vite address in Supabase Auth URL Configuration. For deployment, set the production site URL and supply the same two environment variables in Vercel. Restart Vite or rebuild after changing them.

## Feature status

| Feature | Current behaviour |
| --- | --- |
| Weekly plan | Four meals a day across five diets and seven fitness goals. Goals change portion sizes. |
| Exclusions | On the live branch, excluding peanuts also removes peanut butter. If a meal slot runs out of choices, the old plan stays in place. |
| Shopping | The list adds up ingredient weights across 28 meals. Check marks are temporary. |
| Storage | Guest changes stay in the browser. Signed-in users can manually save, load or delete one week. The database access policy was tested separately. The full email signup flow still needs a live inbox test. |
| Next improvement | Show shopping quantities for uncooked staples. A cooked rice weight works for plating but is awkward in a grocery store. |

### Reading the numbers

The planner estimates daily energy using Mifflin–St Jeor, an activity multiplier and a goal adjustment. Adult profiles outside the app’s 1,200–4,500 kcal target range get a validation message. Nutrition values are estimates. Keto menus aim for under 50 g of estimated net carbs per day. Grains, legumes, meat, seafood and eggs are weighed cooked. Oats, nuts and seeds are dry.

The filter only knows the ingredients listed in each recipe. Check product labels and cross-contact risks separately if you have an allergy.

## AI usage log

| Stage | How AI was used |
| --- | --- |
| Weekly planner | ChatGPT/Codex wrote substantial parts of the React interface, meal selection, portion calculations and tests from my feature requests. |
| Deployment | Codex configured Vercel and Supabase, added the database policy and implemented account-based saving. |
| Ingredient filters | I asked for a way to leave out specific foods. Codex implemented the picker, illustrated meals and checks for swaps and empty menus. |
| Documentation | Codex drafted this README and the architecture notes from the source code and test results. |

Meal generation runs locally with a recipe catalogue and fixed rules. It makes no AI calls.

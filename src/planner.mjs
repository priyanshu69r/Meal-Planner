import { food, menu, diets } from "./food.mjs";

export const goals = {
  "Maintain weight": 0,
  "Lose weight": -500,
  "Gain weight": 500,
  "Cut fat": -400,
  "Bulk up": 500,
  "Lean gain": 200,
  "Build muscle": 200,
};
export const activity = {
  Sedentary: 1.2,
  "Lightly active": 1.375,
  "Moderately active": 1.55,
  "Very active": 1.725,
  "Extra active": 1.9,
};
export const slots = ["Breakfast", "Lunch", "Snack", "Dinner"];
export const fields = { age: [18, 100], height: [120, 230], weight: [35, 250] };
export const sample = {
  diet: "Vegetarian",
  goal: "Maintain weight",
  age: 28,
  height: 165,
  weight: 65,
  sex: "Female",
  activity: "Lightly active",
};

export function target(profile) {
  const { diet, goal, age, height, weight, sex } = profile;
  if (
    !Object.hasOwn(diets, diet) ||
    !Object.hasOwn(goals, goal) ||
    !Object.hasOwn(activity, profile.activity) ||
    !["Female", "Male"].includes(sex) ||
    !Object.entries(fields).every(
      ([key, [lo, hi]]) =>
        Number.isFinite(profile[key]) &&
        profile[key] >= lo &&
        profile[key] <= hi,
    ) ||
    !Number.isInteger(age)
  ) {
    throw Error("Check the profile fields.");
  }
  const resting =
    10 * weight + 6.25 * height - 5 * age + (sex === "Male" ? 5 : -161);
  const calories = Math.round(
    resting * activity[profile.activity] + goals[goal],
  );
  if (calories < 1200 || calories > 4500) {
    throw Error(
      "This estimate is outside the planner’s 1,200–4,500 kcal range. Check your details or ask a dietitian for a tailored plan.",
    );
  }
  return calories;
}

function nutrients(ingredients) {
  const macros = [0, 0, 0];
  for (const [item, grams] of Object.entries(ingredients)) {
    food[item].forEach((value, i) => (macros[i] += (grams * value) / 100));
  }
  const [p, c, f] = macros;
  return [4 * p + 4 * c + 9 * f, p, c, f];
}

function portion(recipe, calories, keto) {
  const factor = calories / nutrients(recipe.ingredients)[0];
  const ingredients = Object.fromEntries(
    Object.entries(recipe.ingredients).map(([name, grams]) => [
      name,
      Math.round(grams * factor),
    ]),
  );
  // Limit the contribution of higher-carb sides in larger keto portions.
  if (keto) {
    const limit = 10;
    const carbs = nutrients(ingredients)[2];
    if (carbs > limit) {
      for (const name in ingredients)
        ingredients[name] = Math.floor((ingredients[name] * limit) / carbs);
      const extra = Math.round(
        (calories - nutrients(ingredients)[0]) /
          nutrients({ Macadamias: 1 })[0],
      );
      if (extra > 0) ingredients.Macadamias = extra;
    }
  }
  return { ...recipe, ingredients, values: nutrients(ingredients) };
}

export function generate(profile, offset = 0) {
  const choices = menu(profile.diet);
  return Array.from({ length: 7 }, (_, day) =>
    choices.map(
      (list, i) =>
        (day * (i % 2 ? 2 : 1) + offset + (i === 3 ? 1 : 0)) % list.length,
    ),
  );
}

export function swap(week, day, slot, diet) {
  const size = menu(diet)[slot].length;
  const row = week[day].slice();
  do {
    row[slot] = (row[slot] + 1) % size;
  } while ((slot === 1 || slot === 3) && row[1] === row[3]);
  return week.map((old, i) => (i === day ? row : old));
}

export function plan(profile, week) {
  const calories = target(profile);
  const choices = menu(profile.diet);
  const grocery = {};
  const days = week.map((row) => {
    const totals = [0, 0, 0, 0];
    const meals = row.map((index, i) => {
      const meal = portion(
        choices[i][index],
        calories * [0.25, 0.32, 0.13, 0.3][i],
        profile.diet === "Keto",
      );
      meal.values.forEach((value, j) => (totals[j] += value));
      for (const [name, g] of Object.entries(meal.ingredients))
        grocery[name] = (grocery[name] || 0) + g;
      return meal;
    });
    return { meals, totals };
  });
  return { days, grocery, calories };
}

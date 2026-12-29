import test from "node:test";
import assert from "node:assert/strict";
import { diets, food } from "./src/food.mjs";
import { sample, goals, generate, plan, swap, target } from "./src/planner.mjs";

const meat = ["Salmon", "Chicken", "Prawns"];
for (const diet in diets) {
  test(diet + " across all goals and rotations", () => {
    for (const goal in goals)
      for (let offset = 0; offset < 14; offset++) {
        const profile = { ...sample, diet, goal };
        const week = generate(profile, offset);
        const { days, grocery, calories } = plan(profile, week);
        assert.equal(days.length, 7);
        const expected = {};
        for (const { meals, totals } of days) {
          assert.equal(meals.length, 4);
          assert.notEqual(meals[1].name, meals[3].name);
          assert.ok(Math.abs(totals[0] - calories) < 30);
          if (diet === "Keto") assert.ok(totals[2] < 50);
          for (const meal of meals)
            for (const [item, grams] of Object.entries(meal.ingredients)) {
              assert.ok(grams > 0);
              expected[item] = (expected[item] || 0) + grams;
            }
        }
        assert.deepEqual(grocery, expected);
        const banned = {
          Vegan: [...meat, "Eggs", "Paneer", "Greek yogurt", "Cheddar"],
          Vegetarian: [...meat, "Eggs"],
          Eggetarian: meat,
        };
        for (const name of banned[diet] || []) assert.ok(!grocery[name]);
        if (diet === "Eggetarian") assert.ok(grocery.Eggs);
        if (diet === "Non-vegetarian") assert.ok(grocery.Chicken);
        for (let slot = 0; slot < 4; slot++) {
          const changed = swap(week, 0, slot, profile);
          assert.notEqual(changed[0][slot], week[0][slot]);
          assert.notEqual(changed[0][1], changed[0][3]);
          assert.deepEqual(changed.slice(1), week.slice(1));
        }
      }
  });
}
test("calorie targets and invalid profiles", () => {
  assert.equal(target(sample), 1898);
  assert.equal(target({ ...sample, goal: "Lose weight" }), 1398);
  assert.equal(target({ ...sample, goal: "Build muscle" }), 2098);
  for (const data of [
    { age: 17 },
    { weight: NaN },
    { height: 0 },
    { diet: "other" },
    { age: 90, weight: 40, goal: "Lose weight" },
  ])
    assert.throws(() => target({ ...sample, ...data }));
});
test("large keto portions stay below 50 g net carbs", () => {
  const p = { ...sample, diet: "Keto", weight: 250 };
  for (let i = 0; i < 14; i++)
    for (const day of plan(p, generate(p, i)).days) {
      assert.ok(day.totals[2] < 50);
      assert.ok(Math.abs(day.totals[0] - target(p)) < 30);
    }
});

test("every single exclusion works for every diet, including swaps and groceries", () => {
  for (const diet of Object.keys(diets))
    for (const item of Object.keys(food)) {
      const profile = { ...sample, diet, excluded: [item] };
      let week = generate(profile, 3);
      for (let slot = 0; slot < 4; slot++) week = swap(week, 1, slot, profile);
      const result = plan(profile, week);
      assert.ok(!(item in result.grocery), diet + " " + item);
      if (item === "Peanuts") assert.ok(!result.grocery["Peanut butter"]);
    }
});
test("combined filters survive rotations and saved profiles", () => {
  for (const diet of Object.keys(diets)) {
    const profile = {
      ...sample,
      diet,
      excluded: [
        "Peanuts",
        "Macadamias",
        "Eggs",
        "Paneer",
        "Mushrooms",
        "Rice",
      ],
    };
    for (let offset = 0; offset < 14; offset++) {
      const saved = JSON.parse(
        JSON.stringify({ profile, week: generate(profile, offset) }),
      );
      const { days, grocery } = plan(saved.profile, saved.week);
      for (const item of profile.excluded) assert.ok(!(item in grocery));
      for (const day of days)
        if (diet === "Keto") assert.ok(day.totals[2] < 50);
    }
  }
});
test("no matches reports an error and a single option cannot loop", () => {
  assert.throws(
    () => generate({ ...sample, excluded: Object.keys(food) }),
    /No breakfast/,
  );
  const profile = { ...sample, excluded: ["Soy milk", "Chickpeas"] };
  const week = generate(profile);
  assert.equal(swap(week, 0, 0, profile), week);
});

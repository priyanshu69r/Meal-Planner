// Approximate grams of protein, available carbs and fat per 100 g.
// Grains, legumes, meats and eggs are weighed cooked. Oats and seeds are dry.
export const food = {
  Macadamias: [8, 5, 76],
  Oats: [13, 58, 7],
  Almonds: [21, 9, 50],
  Walnuts: [15, 7, 65],
  Peanuts: [26, 8, 49],
  Chia: [17, 8, 31],
  "Peanut butter": [25, 14, 50],
  Banana: [1, 20, 0.3],
  Apple: [0.3, 12, 0.2],
  Mango: [1, 14, 0.4],
  Strawberries: [1, 6, 0.3],
  "Soy milk": [3, 1, 2],
  "Greek yogurt": [10, 4, 2],
  Paneer: [18, 2, 21],
  Cheddar: [25, 1, 33],
  Eggs: [13, 1, 11],
  Chicken: [31, 0, 4],
  Salmon: [22, 0, 13],
  Prawns: [24, 0, 1],
  Tofu: [17, 1, 9],
  Chickpeas: [9, 20, 3],
  Lentils: [9, 12, 0.4],
  "Kidney beans": [9, 16, 0.5],
  Rice: [3, 28, 0.3],
  Quinoa: [4, 19, 2],
  Roti: [10, 46, 8],
  "Wholemeal toast": [12, 37, 4],
  Avocado: [2, 2, 15],
  "Olive oil": [0, 0, 100],
  "Coconut milk": [2, 3, 21],
  Tomato: [1, 3, 0.2],
  Spinach: [3, 1, 0.4],
  Cucumber: [1, 3, 0],
  Mushrooms: [3, 2, 0.3],
  Broccoli: [3, 4, 0.4],
  Cauliflower: [2, 3, 0.3],
  Courgette: [1, 2, 0.3],
  "Bell pepper": [1, 4, 0.3],
  Carrot: [1, 7, 0.2],
  "Pumpkin seeds": [30, 5, 49],
};

export const diets = {
  Vegetarian: "Includes dairy, excludes eggs, meat and fish.",
  "Non-vegetarian": "Includes poultry, seafood, eggs and dairy.",
  Eggetarian: "Includes eggs and dairy, excludes meat and fish.",
  Keto: "Low-carb meals with eggs, dairy, meat and fish.",
  Vegan: "Plant foods only, including soy and nuts.",
};

function recipes(rows) {
  return rows.map(([name, ingredients, method]) => ({
    name,
    ingredients,
    method,
  }));
}
const mix = "Combine in a bowl and serve chilled.";
const toast = "Mash the topping, season to taste and spread on warm toast.";
const scramble =
  "Sauté the vegetables until tender. Fold in the cooked protein and serve warm.";
const breakfast = recipes([
  [
    "Banana peanut oats",
    { Oats: 65, Banana: 110, "Peanut butter": 22, "Soy milk": 200 },
    "Simmer oats in soy milk. Stir in peanut butter and top with banana.",
  ],
  [
    "Berry chia pudding",
    { Chia: 35, Strawberries: 140, "Soy milk": 200, Almonds: 35 },
    "Chill chia in soy milk overnight. Add sliced berries and nuts.",
  ],
  [
    "Avocado chickpea toast",
    { "Wholemeal toast": 90, Chickpeas: 100, Avocado: 90, Tomato: 60 },
    toast,
  ],
  [
    "Apple walnut porridge",
    { Apple: 130, Walnuts: 25, Oats: 60, "Soy milk": 200 },
    "Simmer diced apple and oats in soy milk. Top with walnuts.",
  ],
  [
    "Mango smoothie bowl",
    { Mango: 150, Banana: 100, "Soy milk": 220, Oats: 40, Almonds: 22 },
    "Blend everything except almonds. Top with chopped almonds.",
  ],
  [
    "Tofu bhurji with roti",
    { Tofu: 150, Tomato: 90, Spinach: 60, Roti: 80, "Olive oil": 5 },
    "Sauté tomato and spinach in oil. Add crumbled tofu and serve with roti.",
  ],
  [
    "Overnight strawberry oats",
    {
      Oats: 60,
      Chia: 15,
      Strawberries: 150,
      "Soy milk": 200,
      "Peanut butter": 20,
    },
    "Mix and refrigerate overnight. Serve cold.",
  ],
]);
const eggs = recipes([
  [
    "Spinach egg scramble",
    { Eggs: 150, Spinach: 90, "Olive oil": 10, Cheddar: 40 },
    scramble,
  ],
  ["Avocado egg salad", { Eggs: 150, Avocado: 150, Cucumber: 70 }, mix],
  [
    "Mushroom cheddar omelette",
    { Eggs: 150, Mushrooms: 100, Cheddar: 50, "Olive oil": 8 },
    "Sauté mushrooms in oil. Fold into a fully cooked omelette with cheddar.",
  ],
  ["Egg & paneer bhurji", { Eggs: 100, Paneer: 110, Tomato: 60 }, scramble],
  [
    "Cheesy pepper eggs",
    { Eggs: 150, "Bell pepper": 70, Cheddar: 45, "Olive oil": 10 },
    scramble,
  ],
  [
    "Garden egg bowl",
    { Eggs: 150, Spinach: 80, Avocado: 110, "Pumpkin seeds": 20 },
    mix,
  ],
  [
    "Courgette frittata",
    { Eggs: 150, Courgette: 120, Cheddar: 50, "Olive oil": 10 },
    "Soften sliced courgette in oil. Add beaten eggs and cheese and cook until fully set.",
  ],
]);
const snacks = recipes([
  [
    "Apple & peanut butter",
    { Apple: 180, "Peanut butter": 32 },
    "Serve apple wedges with peanut butter.",
  ],
  [
    "Mango chia shake",
    { Mango: 160, "Soy milk": 200, Chia: 18 },
    "Blend and serve chilled.",
  ],
  [
    "Banana almond bites",
    { Banana: 120, Almonds: 30 },
    "Roll banana slices in crushed almonds.",
  ],
  [
    "Crunchy chickpea chaat",
    { Chickpeas: 120, Cucumber: 80, Tomato: 80, Peanuts: 12 },
    mix,
  ],
  ["Berry nut bowl", { Strawberries: 160, Walnuts: 30, Chia: 10 }, mix],
  [
    "Seed & nut mix",
    { Almonds: 15, Peanuts: 15, "Pumpkin seeds": 15 },
    "Dry roast until fragrant. Cool before serving.",
  ],
  [
    "Carrot sticks & bean dip",
    { Carrot: 130, "Kidney beans": 120, "Olive oil": 10 },
    "Mash beans with oil and a splash of water. Serve with carrot sticks.",
  ],
]);
const lowSnacks = recipes([
  ["Toasted trail mix", snacks[5].ingredients, snacks[5].method],
  [
    "Cucumber cheddar bites",
    { Cucumber: 80, Cheddar: 60 },
    "Layer cheese on cucumber rounds.",
  ],
  ["Walnuts & berries", { Walnuts: 38, Strawberries: 40 }, mix],
  [
    "Avocado boats",
    { Avocado: 130, "Pumpkin seeds": 12 },
    "Sprinkle seeds on halved avocado.",
  ],
  [
    "Almond butter bites",
    { Almonds: 20, "Peanut butter": 20 },
    "Mix ground almonds with peanut butter and roll into balls.",
  ],
  [
    "Chia coconut cup",
    { Chia: 20, "Coconut milk": 80 },
    "Mix with a splash of water and chill overnight.",
  ],
  [
    "Paneer skewers",
    { Paneer: 90, "Bell pepper": 50 },
    "Thread onto skewers and grill until browned.",
  ],
]);

// Compose two distinct main courses per day from compatible cooked proteins and sides.
function mains(diet, excluded) {
  const keto = diet === "Keto";
  const proteins = {
    Vegetarian: ["Paneer", "Chickpeas", "Tofu", "Lentils", "Kidney beans"],
    Vegan: ["Tofu", "Chickpeas", "Lentils", "Kidney beans"],
    Eggetarian: ["Eggs", "Tofu", "Paneer", "Eggs", "Chickpeas"],
    "Non-vegetarian": ["Chicken", "Salmon", "Prawns", "Tofu", "Eggs"],
    Keto: ["Salmon", "Chicken", "Paneer", "Eggs", "Tofu"],
  }[diet];
  const sides = [
    [
      "tikka bowl",
      { Tomato: 80, "Bell pepper": 60 },
      "Season with tikka spices and grill with the vegetables.",
    ],
    [
      "coconut curry",
      { Spinach: 90, "Coconut milk": 75 },
      "Simmer with spinach, coconut milk and curry spices.",
    ],
    [
      "broccoli stir-fry",
      { Broccoli: 120 },
      "Stir-fry with chopped broccoli until tender.",
    ],
    [
      "avocado salad",
      { Avocado: 90, Cucumber: 70 },
      "Toss with diced avocado and cucumber.",
    ],
    [
      "palak masala",
      { Spinach: 150, Tomato: 60 },
      "Blend wilted spinach with tomato and spices. Simmer together.",
    ],
    [
      "mushroom sauté",
      { Mushrooms: 140 },
      "Sauté with sliced mushrooms until golden.",
    ],
    [
      "courgette skillet",
      { Courgette: 140, Tomato: 60 },
      "Pan-fry with diced courgette and tomato.",
    ],
  ];
  return recipes(
    Array.from({ length: 14 }, (_, i) => {
      const protein = proteins[i % proteins.length];
      const [style, veg, method] = sides[i % 7];
      const base = keto
        ? excluded.has("Cauliflower")
          ? "Courgette"
          : "Cauliflower"
        : ["Rice", "Roti", "Quinoa"][i % 3];
      const grams = {
        Courgette: 90,
        Cauliflower: 90,
        Rice: 165,
        Roti: 80,
        Quinoa: 190,
      }[base];
      return [
        protein + " " + style + " with " + base.toLowerCase(),
        {
          [protein]: 150,
          ...veg,
          [base]: grams + (veg[base] || 0),
          ...(excluded.has("Olive oil") ? {} : { "Olive oil": keto ? 30 : 10 }),
        },
        method +
          (excluded.has("Olive oil")
            ? " Serve with "
            : " Use the oil for cooking or dressing. Serve with ") +
          base.toLowerCase() +
          ".",
      ];
    }),
  );
}

export function menu(diet, exclusions = []) {
  const excluded = new Set(exclusions);
  if (excluded.has("Peanuts")) excluded.add("Peanut butter");
  const keto = diet === "Keto";
  const morning = keto
    ? eggs
    : ["Non-vegetarian", "Eggetarian"].includes(diet)
      ? breakfast.map((meal, i) =>
          i % 2
            ? meal
            : {
                ...eggs[i],
                name: eggs[i].name + " & toast",
                ingredients: { ...eggs[i].ingredients, "Wholemeal toast": 55 },
                method: eggs[i].method + " Serve with toast.",
              },
        )
      : breakfast;

  const main = mains(diet, excluded);
  const morningOptions = [...morning];
  if (keto && excluded.size) {
    morningOptions.push(
      ...recipes([
        ["Avocado tofu bowl", { Tofu: 160, Avocado: 120, Spinach: 45 }, mix],
        [
          "Paneer breakfast skillet",
          { Paneer: 160, Mushrooms: 80, Tomato: 50 },
          "Pan-sear paneer with diced mushrooms and tomato.",
        ],
        [
          "Coconut chia bowl",
          { Chia: 30, "Coconut milk": 170, Strawberries: 40 },
          "Chill overnight and serve with sliced berries.",
        ],
      ]),
    );
  } else if (excluded.size && morning !== breakfast) {
    morningOptions.push(...breakfast.filter((meal) => !morning.includes(meal)));
  }
  return [morningOptions, main, keto ? lowSnacks : snacks, main].map((list) =>
    list.filter((recipe) =>
      Object.keys(recipe.ingredients).every((item) => !excluded.has(item)),
    ),
  );
}

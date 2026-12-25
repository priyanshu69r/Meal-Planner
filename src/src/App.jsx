import Plate from "../Plate.jsx";
import Exclusions from "../Exclusions.jsx";
import Cloud from "../Cloud.jsx";
import React, { useState } from "react";
import { diets } from "../food.mjs";
import {
  activity,
  fields,
  generate,
  goals,
  plan,
  sample,
  slots,
  swap,
} from "../planner.mjs";

const weekdays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
const key = "meal-planner.week.v1";
const fmt = (n) => Math.round(n).toLocaleString("en-US");
const icons = {
  leaf: "M3 21 16 8M6 18C-2 3 14 6 21 2c0 14-5 21-15 16Z",
  shuffle:
    "M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3M14 9q2-3 4-3h3m-3-3 3 3-3 3",
  swap: "M3 8h17l-4-4M21 16H4l4 4",
  bag: "M5 7h14l2 14H3L5 7Zm4 2V6a3 3 0 0 1 6 0v3",
  calendar: "M3 5h18v16H3ZM3 10h18M8 3v4m8-4v4",
  arrow: "m8 5 7 7-7 7",
  settings: "M3 7h4m4 0h10M3 17h10m4 0h4M7 5h4v4H7Zm6 10h4v4h-4Z",
};
function Icon({ name }) {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={icons[name]} />
    </svg>
  );
}

function Profile({ profile, onSave }) {
  const [diet, setDiet] = useState(profile.diet);
  const [error, setError] = useState("");
  function submit(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    for (const field in fields) values[field] = Number(values[field]);
    try {
      onSave({ ...values, excluded: profile.excluded ?? [] });
      document.getElementById("plan").scrollIntoView();
    } catch (e) {
      setError(e.message);
    }
  }
  function select(label, name, options) {
    return (
      <label>
        {label}
        <select name={name} defaultValue={profile[name]}>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
    );
  }
  return (
    <form onSubmit={submit}>
      <h2>
        <Icon name="settings" /> Plan settings
      </h2>
      <label>
        Dietary preference
        <select
          name="diet"
          value={diet}
          onChange={(e) => setDiet(e.target.value)}
        >
          {Object.keys(diets).map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
      </label>
      <small>{diets[diet]}</small>
      {select("Fitness goal", "goal", Object.keys(goals))}
      <div className="pair">
        {select("Sex", "sex", ["Female", "Male"])}
        <label>
          Age (years)
          <input
            required
            type="number"
            min="18"
            max="100"
            defaultValue={profile.age}
            name="age"
          />
        </label>
      </div>
      <div className="pair">
        {["height", "weight"].map((name, i) => (
          <label key={name}>
            {i ? "Weight (kg)" : "Height (cm)"}
            <input
              required
              type="number"
              name={name}
              min={fields[name][0]}
              max={fields[name][1]}
              step=".1"
              defaultValue={profile[name]}
            />
          </label>
        ))}
      </div>
      {select("Activity level", "activity", Object.keys(activity))}
      {error && <p role="alert">{error}</p>}
      <button className="primary">
        Generate week <Icon name="arrow" />
      </button>
      <small>
        For adults. Estimates only. Check ingredients for allergens. Saving
        stores your details in this browser.
      </small>
    </form>
  );
}

function Nutrition({ totals, calories }) {
  return (
    <div className="summary">
      <div>
        <small>Daily energy</small>
        <strong>
          {fmt(totals[0])} <span>kcal</span>
        </strong>
        <small>Target {fmt(calories)} kcal</small>
      </div>
      {["Protein", "Net carbs", "Fat"].map((label, i) => (
        <div key={label}>
          <small>{label}</small>
          <strong>
            {fmt(totals[i + 1])}
            <span> g</span>
          </strong>
          <div className="track">
            <div
              style={{
                width: ((totals[i + 1] * [4, 4, 9][i]) / totals[0]) * 100 + "%",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function Meal({ meal, index, onSwap }) {
  const [open, setOpen] = useState(false);
  return (
    <article className={"dish dish" + index}>
      <div className="line">
        <button
          className="recipe"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span className="art" aria-hidden="true">
            <Plate ingredients={meal.ingredients} />
          </span>
          <span>
            <em>{slots[index]}</em>
            <b>{meal.name}</b>
            <small>
              {fmt(meal.values[0])} kcal · {fmt(meal.values[1])} g protein
            </small>
          </span>
          <Icon name="arrow" />
        </button>
        <button
          className="swap"
          aria-label={"Swap " + slots[index]}
          disabled={!meal.canSwap}
          title={meal.canSwap ? "Swap meal" : "No other matching meal"}
          onClick={onSwap}
        >
          <Icon name="swap" />
        </button>
      </div>
      {open && (
        <div className="detail">
          <ul>
            {Object.entries(meal.ingredients).map(([name, g]) => (
              <li key={name}>
                {name} · {g} g
              </li>
            ))}
          </ul>
          {meal.method}{" "}
          {meal.ingredients.Macadamias && "Serve macadamias alongside."}
          <p>
            {fmt(meal.values[2])} g net carbs · {fmt(meal.values[3])} g fat
          </p>
        </div>
      )}
    </article>
  );
}

function initial() {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    if (
      data &&
      data.week.length === 7 &&
      data.week.every((row) => row.length === 4)
    ) {
      plan(data.profile, data.week);
      return data;
    }
  } catch {
    /* Storage can be unavailable or stale. */
  }
  return { profile: sample, week: generate(sample), example: true, offset: 0 };
}

export default function App() {
  const [state, setState] = useState(initial);
  const [resetId, setResetId] = useState(0);
  const [day, setDay] = useState(0);
  const [shopping, setShopping] = useState(false);
  const [warning, setWarning] = useState("");
  const { profile, week, offset, example } = state;
  const { days, grocery, calories } = plan(profile, week);
  const current = days[day];
  function update(next) {
    plan(next.profile, next.week);
    setState(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      setWarning("Storage unavailable. Changes will last until you reload.");
    }
  }
  function regenerate(values, isExample = false) {
    const next = values.diet === profile.diet ? (offset + 1) % 14 : 0;
    update({
      profile: values,
      week: generate(values, next),
      offset: next,
      example: isExample,
    });
    setDay(0);
    setShopping(false);
  }
  function clear() {
    setResetId((id) => id + 1);
    try {
      localStorage.removeItem(key);
    } catch {
      setWarning("Could not clear browser storage.");
    }
    setState({
      profile: sample,
      week: generate(sample),
      example: true,
      offset: 0,
    });
    setShopping(false);
    setDay(0);
  }
  return (
    <>
      <header>
        <nav>
          <strong>
            <Icon name="leaf" />
            Meal Planner
          </strong>
          <button
            className={!shopping ? "active" : ""}
            onClick={() => setShopping(false)}
          >
            <Icon name="calendar" />
            My week
          </button>
          <button
            className={shopping ? "active" : ""}
            onClick={() => setShopping(true)}
          >
            <Icon name="bag" />
            Grocery list
          </button>
        </nav>
      </header>
      <main>
        <section className="intro" id="plan">
          <div>
            <em>{example ? "Sample profile" : "Personal plan"} · 7 days</em>
            <h1>{shopping ? "Grocery list" : "Your weekly plan"}</h1>
            <div aria-live="polite">
              {profile.diet} · {profile.goal} · {fmt(calories)} kcal/day
            </div>
          </div>
          <div className="heroArt" aria-hidden="true">
            <Plate ingredients={current.meals[1].ingredients} />
          </div>
          <div className="actions">
            <Exclusions
              selected={profile.excluded}
              apply={(excluded) =>
                regenerate({ ...profile, excluded }, example)
              }
            />
            <a className="edit" href="#settings">
              Edit preferences
            </a>
            {shopping ? (
              <button onClick={() => window.print()}>Print list</button>
            ) : (
              <button onClick={() => regenerate(profile, example)}>
                <Icon name="shuffle" />
                Shuffle week
              </button>
            )}
          </div>
        </section>
        {profile.excluded?.length > 0 && (
          <div className="excluded">
            <strong>Excluded this week</strong>
            {profile.excluded.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        )}
        {warning && <p role="alert">{warning}</p>}
        <div className="workspace">
          <aside id="settings">
            <Cloud
              state={state}
              restore={(next) => {
                update(next);
                setResetId((id) => id + 1);
                setDay(0);
                setShopping(false);
              }}
            />
            <Profile
              key={
                JSON.stringify({ ...profile, excluded: undefined }) +
                example +
                resetId
              }
              profile={profile}
              onSave={regenerate}
            />
            <button className="reset" onClick={clear}>
              Reset local plan
            </button>
          </aside>
          {shopping ? (
            <section
              className="list"
              key={JSON.stringify(week) + JSON.stringify(profile)}
            >
              <h2>For all 28 meals</h2>
              <p>
                Weights are ready to eat. Grains, legumes, meat, seafood and
                eggs are cooked weights. Oats, nuts and seeds are dry.
                Seasonings are extra.
              </p>
              {Object.keys(grocery)
                .sort()
                .map((name) => (
                  <label key={name}>
                    <input type="checkbox" />
                    <span>{name}</span>
                    <b>{fmt(grocery[name])} g</b>
                  </label>
                ))}
            </section>
          ) : (
            <section>
              <div className="days">
                {weekdays.map((name, i) => (
                  <button
                    key={name}
                    aria-label={name}
                    aria-pressed={day === i}
                    onClick={() => setDay(i)}
                  >
                    {name.slice(0, 3)}
                  </button>
                ))}
              </div>
              <Nutrition totals={current.totals} calories={calories} />
              <div className="heading">
                <h2>{weekdays[day]}’s meals</h2>
                <small>Select a meal for details</small>
              </div>
              <div aria-live="polite">
                {current.meals.map((meal, i) => (
                  <Meal
                    key={day + i + meal.name}
                    meal={meal}
                    index={i}
                    onSwap={() =>
                      update({
                        ...state,
                        week: swap(week, day, i, profile),
                      })
                    }
                  />
                ))}
              </div>
              <small>
                Portions are in grams, using cooked weights for eggs, grains,
                legumes, meat and seafood. Oats, nuts and seeds are dry. Bars
                show shares of daily calories.
              </small>
            </section>
          )}
        </div>
      </main>
    </>
  );
}

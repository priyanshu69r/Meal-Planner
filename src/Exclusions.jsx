import React, { useRef, useState } from "react";
import { food } from "./food.mjs";
const groups = {
  "Nuts & seeds": [
    "Peanuts",
    "Peanut butter",
    "Almonds",
    "Walnuts",
    "Macadamias",
    "Pumpkin seeds",
    "Chia",
  ],
  "Dairy & eggs": ["Eggs", "Paneer", "Cheddar", "Greek yogurt"],
  "Meat & seafood": ["Chicken", "Prawns", "Salmon"],
  "Beans & soy": ["Tofu", "Soy milk", "Chickpeas", "Kidney beans", "Lentils"],
  "Grains & breads": ["Oats", "Rice", "Quinoa", "Roti", "Wholemeal toast"],
};
groups["Fruit, vegetables & more"] = Object.keys(food)
  .filter((x) => !Object.values(groups).flat().includes(x))
  .sort();

export default function Exclusions({ selected = [], apply }) {
  const dialog = useRef(null);
  const [draft, setDraft] = useState([]);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  function open() {
    setDraft(selected);
    setQuery("");
    setError("");
    dialog.current.showModal();
  }
  function toggle(item) {
    setError("");
    setDraft(
      draft.includes(item) ? draft.filter((x) => x !== item) : [...draft, item],
    );
  }
  function save() {
    try {
      apply(draft);
      dialog.current.close();
    } catch (e) {
      setError(e.message);
    }
  }
  const filtered = Object.entries(groups)
    .map(([title, items]) => [
      title,
      items.filter((item) =>
        (title + " " + item).toLowerCase().includes(query.toLowerCase().trim()),
      ),
    ])
    .filter(([, items]) => items.length);
  return (
    <>
      <button className="filter" onClick={open} aria-haspopup="dialog">
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M3 5h18M6 12h12M10 19h4" />
        </svg>
        Exclude foods {selected.length > 0 && <b>{selected.length}</b>}
      </button>
      <dialog ref={dialog} aria-labelledby="filter-title">
        <div className="picker">
          <div className="heading">
            <h2 id="filter-title">Foods to exclude</h2>
            <button aria-label="Close" onClick={() => dialog.current.close()}>
              ×
            </button>
          </div>
          <small>
            Choose foods to leave out of every meal. Peanuts also excludes
            peanut butter. For allergies, always check product labels.
          </small>
          <input
            type="search"
            placeholder="Search ingredients"
            aria-label="Search ingredients"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="choices">
            {!filtered.length && <p>No foods found. Try a different search.</p>}
            {filtered.map(([title, items]) => (
              <fieldset key={title}>
                <legend>{title}</legend>
                {items.map((item) => (
                  <label key={item}>
                    <input
                      type="checkbox"
                      checked={draft.includes(item)}
                      onChange={() => toggle(item)}
                    />
                    {item}
                  </label>
                ))}
              </fieldset>
            ))}
          </div>
          {error && (
            <div role="alert">{error} Your current plan is unchanged.</div>
          )}
          <footer>
            <button
              onClick={() => {
                setDraft([]);
                setError("");
                setQuery("");
              }}
            >
              Clear all
            </button>
            <button className="primary" onClick={save}>
              Apply to week ({draft.length})
            </button>
          </footer>
        </div>
      </dialog>
    </>
  );
}

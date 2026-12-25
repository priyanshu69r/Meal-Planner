import React from "react";

// Overhead illustrations assembled from the ingredients in each serving.
const colors = {
  Banana: "#ffe9a0",
  Apple: "#ffcb87",
  Mango: "#ffad21",
  Strawberries: "#e74745",
  Almonds: "#bc642f",
  Walnuts: "#c77936",
  Peanuts: "#f4b65d",
  "Peanut butter": "#c78538",
  Salmon: "#fa8764",
  Prawns: "#ffb19a",
  Chicken: "#eda462",
  Tofu: "#fff0c3",
  Paneer: "#ffda80",
  Chickpeas: "#f6bd4c",
  Lentils: "#de822b",
  "Kidney beans": "#943c36",
  Eggs: "#fffdf2",
  Tomato: "#ef5233",
  "Bell pepper": "#ff9621",
  Cucumber: "#b0db69",
  Avocado: "#9fcd4a",
  Spinach: "#26814d",
  Broccoli: "#398839",
  Courgette: "#82b53f",
  Mushrooms: "#cf9970",
  Carrot: "#ff8328",
  Cheddar: "#ffb528",
  "Pumpkin seeds": "#738c3c",
  Chia: "#543834",
  Cauliflower: "#fff1d5",
  Rice: "#fef7df",
  Quinoa: "#edd397",
  Oats: "#edc88a",
  Roti: "#d8984d",
};
function Piece({ name }) {
  const c = colors[name] || "#dfae71";
  if (
    name === "Eggs" ||
    name === "Banana" ||
    name === "Tomato" ||
    name === "Cucumber"
  )
    return (
      <g>
        <circle
          r="10"
          fill={c}
          stroke={name === "Cucumber" ? "#387945" : "#92341640"}
          strokeWidth="1.5"
        />
        <circle
          r="5"
          fill={name === "Eggs" ? "#ffb51f" : "#fff6b3"}
          opacity={name === "Eggs" ? 1 : 0.45}
        />
        <path
          d="M-6 -4Q-4 -7 0 -7"
          stroke="white"
          fill="none"
          strokeWidth="1.4"
          opacity=".8"
        />
      </g>
    );
  if (["Avocado", "Spinach", "Courgette"].includes(name))
    return (
      <g>
        <path
          d="M-12 8Q-14 -12 12 -9Q14 13 -12 8"
          fill={c}
          stroke="#346333"
          strokeWidth="1"
        />
        <path d="M-11 8L8 -6" stroke="#f3f299" strokeWidth="1.4" />
      </g>
    );
  if (
    [
      "Tofu",
      "Paneer",
      "Mango",
      "Chicken",
      "Salmon",
      "Cheddar",
      "Carrot",
    ].includes(name)
  )
    return (
      <g>
        <rect
          x="-9"
          y="-9"
          width="18"
          height="18"
          rx="4"
          fill={c}
          stroke="#ae532a"
          strokeWidth=".8"
        />
        <path
          d="M-8 6H7V-7"
          stroke="#ac512b"
          opacity=".4"
          strokeWidth="3"
          fill="none"
        />
        <path d="M-6 -5h9" stroke="#fff3bc" strokeWidth="2" />
      </g>
    );
  return (
    <g>
      <ellipse rx="9" ry="6.3" fill={c} stroke="#75361555" />
      <path
        d="M-5 -2Q-2 -5 4 -3"
        fill="none"
        stroke="#fff6d1"
        opacity=".65"
        strokeWidth="1.7"
      />
    </g>
  );
}
export default function Plate({ ingredients }) {
  const items = Object.keys(ingredients).filter(
    (n) => !["Soy milk", "Olive oil", "Coconut milk"].includes(n),
  );
  return (
    <svg className="plate" viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="58" fill="#fffdf2" />
      <circle
        cx="60"
        cy="60"
        r="51"
        fill="#dac9a7"
        stroke="#eee7d6"
        strokeWidth="3"
      />
      <circle
        cx="60"
        cy="61"
        r="48"
        fill={ingredients.Oats ? "#efcf96" : "#876031"}
      />
      {[38, 23, 8].map((r, j) =>
        Array.from({ length: [17, 10, 4][j] }, (_, i) => {
          const t = i / [17, 10, 4][j],
            angle = t * 2 * Math.PI + 0.25;
          const name = items[Math.floor(t * items.length)];
          return (
            <g
              key={i}
              transform={`translate(${60 + r * Math.cos(angle)} ${60 + r * Math.sin(angle)}) rotate(${i * 51 + j * 7}) scale(${j === 0 ? 1 : 1.1})`}
            >
              <Piece name={name} />
            </g>
          );
        }),
      )}
      {Array.from({ length: 33 }, (_, i) => (
        <ellipse
          key={i}
          cx={60 + Math.sin(i * 17) * (8 + i)}
          cy={60 + Math.cos(i * 17) * (8 + i)}
          rx="1.6"
          ry=".9"
          fill={i % 3 ? "#fff1c9" : "#603517"}
          transform={`rotate(${i * 33} 60 60)`}
        />
      ))}
    </svg>
  );
}

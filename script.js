const ui = document.getElementById("ui");
const text = "I Adore you";
const count = 120;

// Heart equation
function heart(t) {
  const x = 16 * Math.pow(Math.sin(t), 3);
  const y =
    13 * Math.cos(t) -
    5 * Math.cos(2 * t) -
    2 * Math.cos(3 * t) -
    Math.cos(4 * t);
  return { x, y };
}

for (let i = 0; i < count; i++) {
  const t = (i / count) * Math.PI * 2;
  const pos = heart(t);

  const span = document.createElement("span");
  span.className = "love_word";
  span.innerText = text;

  span.style.left = 200 + pos.x * 10 + "px";
  span.style.top = 200 - pos.y * 10 + "px";
  span.style.animationDelay = `${i * 0.05}s`;

  ui.appendChild(span);
}
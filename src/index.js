const btn = document.querySelector("#joke-btn");
const jokeWrap = document.querySelector("#joke");
const countInput = document.querySelector("#count");

const jokes = [
  "Why do programmers hate nature? Too many bugs. 🐛",
  "Why did the developer go broke? He used up all his cache. 💸",
  "How do you comfort a JavaScript bug? You console it. 😂",
  "Why was the computer cold? It left its Windows open. 🪟",
  "Why do Java developers wear glasses? Because they don’t C#. 👓",
  "There are 10 kinds of people: those who understand binary and those who don’t. 🔢",
  "A SQL query walks into a bar, walks out of a bar, walks into a bar… 🔁",
  "Git commit -m “Fixed the bug.” Git push. Bug: Am I a joke to you? 😅",
  "I would tell you a UDP joke, but you might not get it. 📡",
  "To understand recursion, you must first understand recursion. ♾️",
];

function getRandomJokes(k) {
  const pool = [...jokes];
  const result = [];
  for (let i = 0; i < k && pool.length; i++) {
    const idx = Math.floor(Math.random() * pool.length);
    result.push(pool.splice(idx, 1)[0]);
  }
  return result;
}

function renderJokes(list) {
  // Clear previous
  jokeWrap.innerHTML = "";
  // Render cards
  list.forEach((text, i) => {
    const card = document.createElement("div");
    card.className = "joke-card";
    card.style.animationDelay = `${i * 60}ms`;
    card.textContent = text;
    jokeWrap.appendChild(card);
  });
}

btn.addEventListener("click", () => {
  const raw = Number(countInput.value);
  const k = Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : 1;
  const items = getRandomJokes(k);
  renderJokes(items);
});

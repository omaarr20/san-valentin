// ====== Pregunta: Sí / No ======
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const btnArea = document.getElementById("btnArea");
const result = document.getElementById("result");
const replay = document.getElementById("replay");

let noDodges = 0;

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Mover el botón "No" dentro del área de botones
function dodgeNo() {
  const areaRect = btnArea.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const maxX = areaRect.width - btnRect.width;
  const maxY = areaRect.height - btnRect.height;

  if (maxY < 0) btnArea.style.minHeight = "110px";

  const x = randomBetween(0, Math.max(0, maxX));
  const y = randomBetween(0, Math.max(0, maxY));

  noBtn.style.position = "absolute";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;

  noDodges++;
  const scale = Math.min(1.0 + noDodges * 0.06, 1.45);
  yesBtn.style.transform = `scale(${scale})`;
}

noBtn.addEventListener("mouseenter", dodgeNo);
noBtn.addEventListener("click", dodgeNo);

yesBtn.addEventListener("click", () => {
  btnArea.style.display = "none";
  result.hidden = false;
  burstHearts(26);
});

replay.addEventListener("click", () => {
  result.hidden = true;
  btnArea.style.display = "flex";
  yesBtn.style.transform = "scale(1)";
  noBtn.style.position = "relative";
  noBtn.style.left = "0";
  noBtn.style.top = "0";
  noDodges = 0;
});

// ====== Corazones flotando ======
const heartsContainer = document.querySelector(".hearts");
const heartChars = ["💗","💖","💘","💝","💞","💕","❤️"];

function spawnHeart() {
  const h = document.createElement("div");
  h.className = "heart";
  h.textContent = heartChars[Math.floor(Math.random() * heartChars.length)];

  const left = Math.random() * 100;
  const size = randomBetween(16, 26);
  const duration = randomBetween(4200, 8200);
  const delay = randomBetween(0, 900);

  h.style.left = `${left}vw`;
  h.style.bottom = `-30px`;
  h.style.fontSize = `${size}px`;
  h.style.animationDuration = `${duration}ms`;
  h.style.animationDelay = `${delay}ms`;

  heartsContainer.appendChild(h);
  setTimeout(() => h.remove(), duration + delay + 200);
}

function burstHearts(count = 18) {
  for (let i = 0; i < count; i++) {
    setTimeout(spawnHeart, i * 60);
  }
}

setInterval(() => {
  if (Math.random() < 0.6) spawnHeart();
}, 520);


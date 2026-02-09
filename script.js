const noLines = [
  "Are you suuure?",
  "I can bring pastries too.",
  "What if the button was red",
  "If you click yes you get a GT3RS",
  "Dr Dre is sad now he wants you to click yes :<"
];

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");
const heartsLayer = document.querySelector(".floating-hearts");
const penguinsLayer = document.querySelector(".floating-penguins");
const card = document.getElementById("card");
const photoReveal = document.getElementById("photoReveal");

let noClicks = 0;
let yesScale = 1;

function spawnHeartBurst(amount = 18) {
  for (let i = 0; i < amount; i += 1) {
    const heart = document.createElement("span");
    heart.className = "heart";
    const left = Math.random() * 100;
    const size = 10 + Math.random() * 16;
    const duration = 3 + Math.random() * 3;

    heart.style.left = `${left}%`;
    heart.style.bottom = "-20px";
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;
    heart.style.animationDuration = `${duration}s`;

    heart.style.background = `hsla(${340 + Math.random() * 20}, 90%, ${75 + Math.random() * 12}%, 0.9)`;

    heartsLayer.appendChild(heart);
    setTimeout(() => heart.remove(), duration * 1000);
  }
}

function celebrate() {
  card.classList.remove("celebrate");
  void card.offsetWidth;
  card.classList.add("celebrate");
}

function spawnPenguin(amount = 2) {
  for (let i = 0; i < amount; i += 1) {
    const penguin = document.createElement("span");
    penguin.className = "penguin-float";
    penguin.textContent = "🐧";

    const left = Math.random() * 100;
    const duration = 5 + Math.random() * 3;
    penguin.style.left = `${left}%`;
    penguin.style.animationDuration = `${duration}s`;

    penguinsLayer.appendChild(penguin);
    setTimeout(() => penguin.remove(), duration * 1000);
  }
}

yesBtn.addEventListener("click", () => {
  message.textContent = "Best answer ever. Penguin date night is official. <3";
  spawnHeartBurst(32);
  spawnPenguin(8);
  celebrate();
  if (photoReveal) {
    photoReveal.classList.add("is-visible");
    photoReveal.setAttribute("aria-hidden", "false");
  }
  noBtn.disabled = true;
  noBtn.textContent = "Too late now :)";
  noBtn.style.opacity = "0.55";
});

noBtn.addEventListener("click", () => {
  const line = noLines[Math.min(noClicks, noLines.length - 1)];
  message.textContent = line;
  if (line === "What if the button was red") {
    yesBtn.style.background = "#d00000";
    yesBtn.style.color = "#ffffff";
    yesBtn.style.boxShadow = "0 10px 20px rgba(208, 0, 0, 0.4)";
  }

  noClicks += 1;
  yesScale = Math.min(yesScale + 0.13, 1.9);
  yesBtn.style.transform = `scale(${yesScale})`;

  const shrink = Math.max(1 - noClicks * 0.11, 0.35);
  noBtn.style.transform = `scale(${shrink})`;

  if (noClicks > 2) {
    spawnHeartBurst(8);
    spawnPenguin(1);
  }
});

setInterval(() => spawnHeartBurst(3), 1400);
setInterval(() => spawnPenguin(1), 2800);

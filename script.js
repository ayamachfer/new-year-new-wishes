
/* =========================
   SECRET LETTER
========================= */

const secretBtn = document.getElementById("secretBtn");
const secretMessage = document.getElementById("secretMessage");

secretBtn.addEventListener("click", () => {

  secretMessage.classList.toggle("show");

  secretBtn.textContent = secretMessage.classList.contains("show")
    ? "Close your letter 💗"
    : "Open your letter 💗";

});


/* =========================
   COUNTDOWN
========================= */

const newYearDate = new Date("2027-01-01T00:00:00").getTime();

let midnightFireworksPlayed = false;

function updateCountdown() {

  const now = Date.now();
  const distance = newYearDate - now;

  if (distance <= 0) {

    document.getElementById("days").textContent = "00";
    document.getElementById("hours").textContent = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";

    if (!midnightFireworksPlayed) {
      midnightFireworksPlayed = true;
      startFireworks();
    }

    return;
  }

  const days = Math.floor(distance / 86400000);
  const hours = Math.floor((distance % 86400000) / 3600000);
  const minutes = Math.floor((distance % 3600000) / 60000);
  const seconds = Math.floor((distance % 60000) / 1000);

  document.getElementById("days").textContent =
    String(days).padStart(2, "0");

  document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");

  document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");

  document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");

}

updateCountdown();
setInterval(updateCountdown, 1000);


/* =========================
   WISHES
========================= */

const wishes = document.querySelectorAll(".wish");
const wishResult = document.getElementById("wishResult");

const wishMessages = [
  "May your days be filled with little reasons to smile. 🌸",
  "May every effort bring you closer to your dreams. ✨",
  "May your heart always find a reason to feel peaceful. 🦋",
  "May everything you've been wishing for come true. 🌙",
  "Never stop smiling. Your happiness matters. 💕",
  "May love always find its way into your life. 🌷",
  "And hopefully, may we create a thousand more memories together. 🥹"
];

wishes.forEach((wish, index) => {

  wish.addEventListener("click", () => {

    wishes.forEach(item => item.classList.remove("active"));

    wish.classList.add("active");

    wishResult.textContent = wishMessages[index];

  });

});


/* =========================
   SCRATCH TO REVEAL
========================= */

const scratchCanvas = document.getElementById("scratchCanvas");
const scratchCtx = scratchCanvas.getContext("2d");

const scratchHint = document.getElementById("scratchHint");

let isScratching = false;
let scratchRevealed = false;

function setupScratchCard() {

  const rect = scratchCanvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;

  scratchCanvas.width = rect.width * dpr;
  scratchCanvas.height = rect.height * dpr;

  scratchCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const gradient = scratchCtx.createLinearGradient(
    0, 0, rect.width, rect.height
  );

  gradient.addColorStop(0, "#f6c5d8");
  gradient.addColorStop(0.5, "#e9a8c2");
  gradient.addColorStop(1, "#d77b9d");

  scratchCtx.globalCompositeOperation = "source-over";
  scratchCtx.fillStyle = gradient;
  scratchCtx.fillRect(0, 0, rect.width, rect.height);

  scratchCtx.fillStyle = "#ffffff";
  scratchCtx.font = "600 12px Poppins";
  scratchCtx.textAlign = "center";

  scratchCtx.fillText(
    "A LITTLE SURPRISE FOR YOU",
    rect.width / 2,
    rect.height / 2 - 15
  );

  scratchCtx.font = "30px serif";

  scratchCtx.fillText(
    "♡",
    rect.width / 2,
    rect.height / 2 + 25
  );

  scratchCtx.font = "10px Poppins";

  scratchCtx.fillText(
    "SCRATCH HERE",
    rect.width / 2,
    rect.height / 2 + 60
  );

  scratchCtx.globalCompositeOperation = "destination-out";

}

function getScratchPosition(event) {

  const rect = scratchCanvas.getBoundingClientRect();

  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top
  };

}

function scratch(event) {

  if (!isScratching || scratchRevealed) return;

  const pos = getScratchPosition(event);

  scratchCtx.beginPath();

  scratchCtx.arc(pos.x, pos.y, 23, 0, Math.PI * 2);

  scratchCtx.fill();

  checkScratchProgress();

}

function checkScratchProgress() {

  const imageData = scratchCtx.getImageData(
    0,
    0,
    scratchCanvas.width,
    scratchCanvas.height
  );

  let transparent = 0;

  for (let i = 3; i < imageData.data.length; i += 4) {

    if (imageData.data[i] < 50) {
      transparent++;
    }

  }

  const percentage =
    transparent / (imageData.data.length / 4);

  if (percentage > 0.45) {

    scratchRevealed = true;

    scratchCtx.clearRect(
      0,
      0,
      scratchCanvas.width,
      scratchCanvas.height
    );

    scratchHint.textContent =
      "💗 You found your little surprise! 💗";

  }

}

scratchCanvas.addEventListener("pointerdown", event => {

  if (scratchRevealed) return;

  isScratching = true;

  scratchCanvas.setPointerCapture(event.pointerId);

  scratch(event);

});

scratchCanvas.addEventListener("pointermove", scratch);

scratchCanvas.addEventListener("pointerup", () => {
  isScratching = false;
});

scratchCanvas.addEventListener("pointercancel", () => {
  isScratching = false;
});


/* =========================
   ROMANTIC QUESTION
========================= */

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const answerMessage = document.getElementById("answerMessage");
const finalSurprise = document.getElementById("finalSurprise");

yesBtn.addEventListener("click", () => {

  answerMessage.textContent = "I knew you'd say YES!❤️";

  finalSurprise.classList.add("show");

  yesBtn.textContent = "OUR 2027 BEGINS ♡";

  yesBtn.disabled = true;

  noBtn.style.display = "none";

  finalSurprise.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

  launchFireworksBurst();

});


/* NO BUTTON RUNS AWAY */

function runAway() {

  const padding = 20;

  const width = noBtn.offsetWidth;
  const height = noBtn.offsetHeight;

  const maxX = Math.max(
    padding,
    window.innerWidth - width - padding
  );

  const maxY = Math.max(
    padding,
    window.innerHeight - height - padding
  );

  const newX = padding + Math.random() * (maxX - padding);
  const newY = padding + Math.random() * (maxY - padding);

  noBtn.style.position = "fixed";
  noBtn.style.left = newX + "px";
  noBtn.style.top = newY + "px";
  noBtn.style.zIndex = "100";
}

noBtn.addEventListener("pointerenter", runAway);

noBtn.addEventListener("click", event => {

  event.preventDefault();

  runAway();

});


/* =========================
   FLOATING HEARTS
========================= */

const heartsContainer = document.getElementById("hearts");

function createHeart() {

  const heart = document.createElement("span");

  heart.className = "heart";

  heart.textContent = ["♡", "♥", "💗", "💕", "✧"][
    Math.floor(Math.random() * 5)
  ];

  heart.style.left = Math.random() * 100 + "vw";

  heart.style.fontSize = (12 + Math.random() * 15) + "px";

  heart.style.animationDuration = (7 + Math.random() * 6) + "s";

  heartsContainer.appendChild(heart);

  setTimeout(() => heart.remove(), 13000);

}

setInterval(createHeart, 900);


/* =========================
   FIREWORKS
========================= */

const fireworksCanvas = document.getElementById("fireworksCanvas");
const fwCtx = fireworksCanvas.getContext("2d");

let particles = [];
let fireworksAnimation = false;

function resizeFireworks() {

  const dpr = window.devicePixelRatio || 1;

  fireworksCanvas.width = window.innerWidth * dpr;
  fireworksCanvas.height = window.innerHeight * dpr;

  fwCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

}

resizeFireworks();

window.addEventListener("resize", resizeFireworks);

function createFirework(x, y) {

  const colors = [
    "#f4a8c5",
    "#ffffff",
    "#e9c5ef",
    "#d77b9d",
    "#f8dce8"
  ];

  const color = colors[Math.floor(Math.random() * colors.length)];

  for (let i = 0; i < 65; i++) {

    const angle = Math.random() * Math.PI * 2;
    const speed = 1.5 + Math.random() * 5;

    particles.push({

      x,
      y,

      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,

      alpha: 1,

      color,

      size: 1.5 + Math.random() * 2

    });

  }

}

function animateFireworks() {

  fwCtx.clearRect(
    0,
    0,
    window.innerWidth,
    window.innerHeight
  );

  particles.forEach((particle, index) => {

    particle.x += particle.vx;
    particle.y += particle.vy;

    particle.vy += 0.025;
    particle.vx *= 0.99;

    particle.alpha -= 0.012;

    fwCtx.globalAlpha = Math.max(0, particle.alpha);
    fwCtx.fillStyle = particle.color;

    fwCtx.beginPath();

    fwCtx.arc(
      particle.x,
      particle.y,
      particle.size,
      0,
      Math.PI * 2
    );

    fwCtx.fill();

    if (particle.alpha <= 0) {
      particles.splice(index, 1);
    }

  });

  fwCtx.globalAlpha = 1;

  if (fireworksAnimation) {
    requestAnimationFrame(animateFireworks);
  } else {
    fwCtx.clearRect(
      0,
      0,
      window.innerWidth,
      window.innerHeight
    );
  }

}

function startFireworks() {

  if (fireworksAnimation) return;

  fireworksAnimation = true;

  animateFireworks();

  let launches = 0;

  const interval = setInterval(() => {

    createFirework(
      40 + Math.random() * (window.innerWidth - 80),
      50 + Math.random() * (window.innerHeight * 0.55)
    );

    launches++;

    if (launches >= 20) {

      clearInterval(interval);

      setTimeout(() => {

        fireworksAnimation = false;

      }, 5000);

    }

  }, 400);

}

function launchFireworksBurst() {

  if (!fireworksAnimation) {

    fireworksAnimation = true;

    animateFireworks();

  }

  for (let i = 0; i < 6; i++) {

    setTimeout(() => {

      createFirework(
        60 + Math.random() * (window.innerWidth - 120),
        70 + Math.random() * (window.innerHeight * 0.5)
      );

    }, i * 350);

  }

  setTimeout(() => {

    if (particles.length === 0) {
      fireworksAnimation = false;
    }

  }, 5000);

}


/* =========================
   INITIALIZE
========================= */

window.addEventListener("load", () => {
  setupScratchCard();
});

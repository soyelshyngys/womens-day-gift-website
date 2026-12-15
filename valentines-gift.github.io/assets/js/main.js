const startButton = document.querySelector(".start-button");
const giftContainer = document.querySelector(".gift-container");
const giftBox = document.querySelector(".gift-box");
const gallery = document.querySelector(".gallery");
const flowers = document.querySelector(".flowers");
const musicButton = document.querySelector(".music-toggle");
const music = document.querySelector("audio");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

function showGift() {
  document.querySelector(".welcome-message").classList.add("hide");
  setTimeout(
    () => {
      giftContainer.classList.add("show");
      giftBox.disabled = false;
      giftBox.focus({ preventScroll: true });
      scatterFlowers();
    },
    reducedMotion.matches ? 0 : 500,
  );
}

function openGift() {
  giftBox.disabled = true;
  giftBox.classList.add("open");
  setTimeout(
    () => {
      giftContainer.hidden = true;
      gallery.hidden = false;
      gallery.focus({ preventScroll: true });
      scatterFlowers();
    },
    reducedMotion.matches ? 0 : 1000,
  );
}

function floatFlower() {
  if (reducedMotion.matches || document.hidden) return;
  const flower = document.createElement("span");
  flower.className = "flower";
  flower.style.left = `${Math.random() * 100}vw`;
  flower.style.fontSize = `${15 + Math.random() * 20}px`;
  flower.style.animationDuration = `${2 + Math.random() * 3}s`;
  flower.addEventListener("animationend", () => flower.remove(), {
    once: true,
  });
  flowers.append(flower);
}

function scatterFlowers() {
  if (reducedMotion.matches) return;
  for (let i = 0; i < 30; i++) setTimeout(floatFlower, i * 100);
}

function updateMusicButton() {
  const playing = !music.paused;
  musicButton.setAttribute("aria-pressed", String(playing));
  musicButton.querySelector("i").className = playing
    ? "fas fa-pause"
    : "fas fa-music";
}

async function toggleMusic() {
  if (!music.paused) {
    music.pause();
    return;
  }
  try {
    await music.play();
  } catch {
    updateMusicButton();
  }
}

startButton.addEventListener("click", showGift, { once: true });
giftBox.addEventListener("click", openGift, { once: true });
musicButton.addEventListener("click", toggleMusic);
music.addEventListener("playing", updateMusicButton);
music.addEventListener("pause", updateMusicButton);

setInterval(() => {
  if (Math.random() > 0.7) floatFlower();
}, 500);

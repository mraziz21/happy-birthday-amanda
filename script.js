const lightCandleBtn = document.getElementById("lightCandleBtn");
const candles = document.getElementById("candles");
const petals = document.getElementById("petals");
const floatingLayer = document.getElementById("floatingLayer");
const confettiLayer = document.getElementById("confettiLayer");
const wishLines = Array.from(document.querySelectorAll(".wish-line"));
const showWishBtn = document.getElementById("showWishBtn");
const musicToggleBtn = document.getElementById("musicToggleBtn");
const birthdayMusic = document.getElementById("birthdayMusic");
const pageViews = Array.from(document.querySelectorAll(".page-view"));
const pageLinks = Array.from(document.querySelectorAll(".page-link"));

let candlesLit = false;
let musicPlaying = false;
let nextWishIndex = 0;

function updateWishButtonState() {
  if (!showWishBtn) return;

  const allShown = nextWishIndex >= wishLines.length;
  showWishBtn.innerHTML = allShown
    ? '<span>All Wishes Shown</span><span class="btn-icon" aria-hidden="true">✨</span>'
    : '<span>Show Wish</span><span class="btn-icon" aria-hidden="true">💌</span>';
  showWishBtn.disabled = allShown;
}

function revealNextWish() {
  const nextWish = wishLines[nextWishIndex];
  if (!nextWish) {
    updateWishButtonState();
    return;
  }

  nextWish.classList.add("show");
  nextWishIndex += 1;
  releaseHearts(8);
  updateWishButtonState();
}

function showPage(pageName) {
  pageViews.forEach((view) => {
    view.classList.toggle("active", view.dataset.page === pageName);
  });

  if (pageName === "cake") {
    makeConfetti(90);
  }
}

function makeConfetti(count = 90) {
  if (!confettiLayer) return;

  const colors = ["#f96297", "#f2c96a", "#42b3a5", "#7f6edb", "#ffffff"];
  for (let i = 0; i < count; i += 1) {
    const bit = document.createElement("span");
    bit.className = "confetti";
    bit.style.left = `${Math.random() * 100}%`;
    bit.style.background = colors[Math.floor(Math.random() * colors.length)];
    bit.style.animationDelay = `${Math.random() * 0.8}s`;
    bit.style.animationDuration = `${2.1 + Math.random() * 1.8}s`;
    confettiLayer.appendChild(bit);
    setTimeout(() => bit.remove(), 4200);
  }
}

function releaseHearts(amount = 14) {
  if (!floatingLayer) return;

  for (let i = 0; i < amount; i += 1) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = "❤️";
    heart.setAttribute("aria-hidden", "true");
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.bottom = `${8 + Math.random() * 18}%`;
    heart.style.animationDelay = `${Math.random() * 0.35}s`;
    floatingLayer.appendChild(heart);
    setTimeout(() => heart.remove(), 2400);
  }
}

function addPetals(total = 18) {
  if (!petals) return;

  for (let i = 0; i < total; i += 1) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDelay = `${Math.random() * 9}s`;
    petal.style.animationDuration = `${10 + Math.random() * 8}s`;
    petals.appendChild(petal);
  }
}

function updateMusicButtonState() {
  if (!musicToggleBtn) return;

  const label = musicPlaying ? "Pause Music" : "Play Music";
  musicToggleBtn.innerHTML = `<span>${label}</span><span class="btn-icon soft-icon" aria-hidden="true">❤️</span>`;
  musicToggleBtn.setAttribute("aria-pressed", String(musicPlaying));
  musicToggleBtn.classList.toggle("playing", musicPlaying);
}

function startMusic() {
  if (!birthdayMusic) return;

  birthdayMusic.volume = 0.72;
  birthdayMusic.play()
    .then(() => {
      musicPlaying = true;
      updateMusicButtonState();
    })
    .catch(() => {
      musicPlaying = false;
      updateMusicButtonState();
    });
}

function stopMusic() {
  if (birthdayMusic) {
    birthdayMusic.pause();
  }
  musicPlaying = false;
  updateMusicButtonState();
}

function updateCandleButtonState() {
  if (!lightCandleBtn) return;

  const label = candlesLit ? "Candles Are Lit" : "Light the Candle";
  const icon = candlesLit ? "✨" : "🕯️";
  lightCandleBtn.innerHTML = `<span>${label}</span><span class="btn-icon" aria-hidden="true">${icon}</span>`;
}

document.addEventListener("click", (event) => {
  const nextLink = event.target.closest("a.btn-primary, a.btn-secondary");
  if (nextLink) {
    releaseHearts(16);
  }
});

pageLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const pageName = link.dataset.targetPage;
    history.pushState({ pageName }, "", `#${pageName}`);
    showPage(pageName);
    startMusic();
  });
});

window.addEventListener("popstate", () => {
  const pageName = window.location.hash.replace("#", "") || "home";
  showPage(pageName);
  startMusic();
});

if (lightCandleBtn && candles) {
  lightCandleBtn.addEventListener("click", () => {
    candlesLit = !candlesLit;
    candles.classList.toggle("lit", candlesLit);
    updateCandleButtonState();

    if (candlesLit) {
      makeConfetti(140);
      releaseHearts(24);
    }
  });
}

if (musicToggleBtn && birthdayMusic) {
  musicToggleBtn.addEventListener("click", () => {
    if (musicPlaying) {
      stopMusic();
      return;
    }
    startMusic();
  });
}

if (showWishBtn) {
  showWishBtn.addEventListener("click", revealNextWish);
}

if (birthdayMusic) {
  birthdayMusic.addEventListener("pause", () => {
    if (!birthdayMusic.ended) {
      startMusic();
    }
  });

  ["click", "touchstart", "keydown"].forEach((eventName) => {
    document.addEventListener(eventName, startMusic, { once: true });
  });
}

addPetals();
showPage(window.location.hash.replace("#", "") || "home");
startMusic();
updateCandleButtonState();
updateWishButtonState();

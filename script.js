
let currentPage = 1;

// ===================================
// PAGE NAVIGATION
// ===================================

function nextPage(pageNumber) {
    const current = document.querySelector(".page.active");

    if (current) {
        current.classList.remove("active");
    }

    const next = document.getElementById("page" + pageNumber);

    if (next) {
        next.classList.add("active");
    }

    currentPage = pageNumber;

    if (pageNumber !== 4) {
        const video = document.querySelector(".video-container iframe");

        if (video) {
            video.contentWindow.postMessage(
                JSON.stringify({
                    event: "command",
                    func: "pauseVideo",
                    args: []
                }),
                "*"
            );
        }
    }
}

// ===================================
// OPEN BIRTHDAY LETTER
// ===================================

function openLetter() {
    const letter = document.getElementById("letter");

    if (letter) {
        letter.classList.toggle("open");
    }
}

// ===================================
// FLOATING HEARTS AND STARS
// ===================================

const symbols = ["💗", "💕", "✨", "🌸", "💖"];

function createFloating() {
    const effects = document.getElementById("effects");

    if (!effects) return;

    const item = document.createElement("div");

    item.className = "floating";
    item.textContent = symbols[
        Math.floor(Math.random() * symbols.length)
    ];

    item.style.left = Math.random() * 100 + "%";
    item.style.fontSize = (15 + Math.random() * 25) + "px";
    item.style.animationDuration = (5 + Math.random() * 5) + "s";

    effects.appendChild(item);

    setTimeout(() => item.remove(), 11000);
}

setInterval(createFloating, 600);

// ===================================
// BIRTHDAY CELEBRATION
// ===================================

function celebrate() {
    const wishMessage = document.getElementById("wishMessage");

    if (wishMessage) {
        wishMessage.textContent =
            "May all your wishes come true! You deserve all the happiness! 💖";
    }

    const colors = [
        "#ff4d88",
        "#ffd166",
        "#a78bfa",
        "#70d6ff",
        "#ff99c8"
    ];

    for (let i = 0; i < 150; i++) {
        const piece = document.createElement("div");

        piece.className = "confetti";
        piece.style.left = Math.random() * 100 + "vw";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDuration = (2 + Math.random() * 3) + "s";
        piece.style.animationDelay = Math.random() * 1.5 + "s";

        document.body.appendChild(piece);

        setTimeout(() => piece.remove(), 6000);
    }
}

// ===================================
// ORIGINAL BIRTHDAY COUNTDOWN
// ===================================

// December 1, 2026 at 6:00 PM Philippine Time

const unlockDate = new Date(
    "2026-12-01T18:00:00+08:00"
).getTime();

let countdownInterval = null;

function updateCountdown() {
    const countdownScreen =
        document.getElementById("countdownScreen");

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    if (
        !countdownScreen ||
        !daysElement ||
        !hoursElement ||
        !minutesElement ||
        !secondsElement
    ) {
        console.error("Countdown elements not found!");
        return;
    }

    const distance = unlockDate - Date.now();

    if (distance <= 0) {
        countdownScreen.style.display = "none";

        if (countdownInterval !== null) {
            clearInterval(countdownInterval);
        }

        if (gameRunning) {
            finishHeartGame(false, "Your birthday surprise is ready! 💗");
        }

        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
}

// ===================================
// CATCH THE HEARTS GAME
// ===================================

let heartScore = 0;
let heartTimeLeft = 30;
let gameRunning = false;

let gameSpawnInterval = null;
let gameTimerInterval = null;

function startHeartGame() {
    const panel = document.getElementById("heartGamePanel");
    const arena = document.getElementById("heartArena");
    const startButton = document.getElementById("startGameButton");
    const replayButton = document.getElementById("replayGameButton");
    const message = document.getElementById("heartGameMessage");

    if (!panel || !arena) return;

    // Clear previous game
    clearInterval(gameSpawnInterval);
    clearInterval(gameTimerInterval);

    heartScore = 0;
    heartTimeLeft = 30;
    gameRunning = true;

    arena.innerHTML = "";
    panel.style.display = "block";

    startButton.style.display = "none";
    replayButton.style.display = "none";

    document.getElementById("heartScore").textContent = "0";
    document.getElementById("heartTime").textContent = "30";

    message.textContent = "Catch 10 hearts before time runs out! 💗";

    // Start creating falling hearts
    createHeart();

    gameSpawnInterval = setInterval(createHeart, 650);

    // Game timer
    gameTimerInterval = setInterval(() => {
        heartTimeLeft--;

        document.getElementById("heartTime").textContent =
            heartTimeLeft;

        if (heartTimeLeft <= 0) {
            finishHeartGame(false);
        }

    }, 1000);
}

function createHeart() {
    if (!gameRunning) return;

    const arena = document.getElementById("heartArena");

    if (!arena) return;

    const heart = document.createElement("button");

    heart.type = "button";
    heart.className = "heart-target";
    heart.textContent = ["💗", "💕", "💖", "💘", "❤️"][
        Math.floor(Math.random() * 5)
    ];

    heart.style.left =
        Math.random() * (arena.clientWidth - 40) + "px";

    heart.addEventListener("click", () => {
        if (!gameRunning) return;

        heartScore++;

        document.getElementById("heartScore").textContent =
            heartScore;

        heart.remove();

        if (heartScore >= 10) {
            finishHeartGame(true);
        }
    });

    heart.addEventListener("animationend", () => {
        heart.remove();
    });

    arena.appendChild(heart);
}

function finishHeartGame(won, customMessage = null) {
    gameRunning = false;

    clearInterval(gameSpawnInterval);
    clearInterval(gameTimerInterval);

    const arena = document.getElementById("heartArena");
    const message = document.getElementById("heartGameMessage");
    const replayButton = document.getElementById("replayGameButton");
    const startButton = document.getElementById("startGameButton");

    if (arena) {
        arena.innerHTML = "";
    }

    if (customMessage) {
        message.textContent = customMessage;
    } else if (won) {
        message.textContent =
            "Yay! You caught 10 hearts! You're amazing, Kate! 💗🎉";
    } else {
        message.textContent =
            "Time's up! That's okay. You're still special! 💕";
    }

    replayButton.style.display = "inline-block";
}

// ===================================
// START THE ORIGINAL COUNTDOWN
// ===================================

updateCountdown();

countdownInterval = setInterval(updateCountdown, 1000);

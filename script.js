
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

    // Pause YouTube video when leaving page 4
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

        piece.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        piece.style.animationDelay =
            Math.random() * 1.5 + "s";

        document.body.appendChild(piece);

        setTimeout(() => piece.remove(), 6000);
    }
}

// ===================================
// ORIGINAL BIRTHDAY COUNTDOWN
// ===================================

// December 1, 2026 at exactly 6:00 PM
// Philippine Time (UTC+8)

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

    // Reveal birthday website when countdown ends
    if (distance <= 0) {
        countdownScreen.style.display = "none";

        if (countdownInterval !== null) {
            clearInterval(countdownInterval);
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

// Start countdown
updateCountdown();

countdownInterval = setInterval(updateCountdown, 1000);


/* ===================================
   CATCH THE HEARTS GAME
=================================== */

.heart-game {
    width: 100%;
    max-width: 420px;
    margin: 25px auto;
    text-align: center;
}

.game-intro {
    color: #c75c83;
    font-weight: bold;
    margin-bottom: 12px;
}

.heart-game-panel {
    display: none;
    margin-top: 18px;
    padding: 15px;
    background: rgba(255, 255, 255, 0.75);
    border: 1px solid #ffd0e1;
    border-radius: 20px;
    box-shadow: 0 8px 25px rgba(217, 77, 121, 0.12);
}

.game-scoreboard {
    display: flex;
    justify-content: space-around;
    gap: 10px;
    color: #d94d79;
    font-weight: bold;
    margin-bottom: 12px;
}

.heart-arena {
    position: relative;
    width: 100%;
    height: 230px;
    overflow: hidden;
    background: linear-gradient(180deg, #fff0f6, #ffe0ec);
    border: 2px solid #ffc1d8;
    border-radius: 16px;
    touch-action: manipulation;
}

.heart-target {
    position: absolute;
    top: -45px;
    padding: 0;
    border: none;
    background: transparent;
    box-shadow: none;
    font-size: 30px;
    line-height: 1;
    cursor: pointer;
    animation: heartFall 3.2s linear forwards;
    z-index: 2;
}

.heart-target:hover {
    transform: scale(1.2);
}

@keyframes heartFall {
    from {
        top: -45px;
    }

    to {
        top: 250px;
    }
}

#heartGameMessage {
    color: #a94d70;
    font-size: 14px;
    margin: 12px 0;
}

#replayGameButton {
    margin-top: 8px;
}

@media(max-width: 600px) {
    .heart-game {
        max-width: 100%;
    }

    .heart-arena {
        height: 210px;
    }

    .heart-target {
        font-size: 27px;
    }
}


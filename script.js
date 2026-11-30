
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
    document.getElementById("letter").classList.toggle("open");
}

// ===================================
// FLOATING HEARTS AND STARS
// ===================================

const symbols = ["💗", "💕", "✨", "🌸", "💖"];

function createFloating() {
    const item = document.createElement("div");

    item.className = "floating";

    item.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    item.style.left = Math.random() * 100 + "%";

    item.style.fontSize =
        (15 + Math.random() * 25) + "px";

    item.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    document.getElementById("effects").appendChild(item);

    setTimeout(() => item.remove(), 11000);
}

setInterval(createFloating, 600);

// ===================================
// BIRTHDAY CELEBRATION
// ===================================

function celebrate() {
    document.getElementById("wishMessage").textContent =
        "May all your wishes come true! You deserve all the happiness! 💖";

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
// BIRTHDAY COUNTDOWN
// ===================================

// December 1, 2026 at 6:00 PM
// Philippine Time (UTC+8)

const unlockDate = new Date(
    "2026-12-01T18:00:00+08:00"
).getTime();

const countdownScreen =
    document.getElementById("countdownScreen");

let countdownInterval;

function updateCountdown() {

    const now = Date.now();

    const distance = unlockDate - now;

    // Unlock birthday website
    if (distance <= 0) {

        countdownScreen.style.display = "none";

        clearInterval(countdownInterval);

        return;
    }

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    
// ===================================
// BIRTHDAY COUNTDOWN
// ===================================

const unlockDate = new Date(
    "2026-12-01T18:00:00+08:00"
).getTime();

function updateCountdown() {
    const now = Date.now();
    const distance = unlockDate - now;

    const countdownScreen =
        document.getElementById("countdownScreen");

    if (!countdownScreen) return;

    if (distance <= 0) {
        countdownScreen.style.display = "none";
        return;
    }

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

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


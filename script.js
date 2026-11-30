
// ===================================
// PAGE NAVIGATION
// ===================================

let currentPage = 1;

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
// FLOATING BACKGROUND EFFECTS
// Reduced frequency for performance
// ===================================

const symbols = ["💗", "💕", "✨", "🌸", "💖"];

function createFloating() {

    const effects = document.getElementById("effects");

    if (!effects) return;

    // Limit background effects
    if (effects.children.length >= 10) return;

    const item = document.createElement("div");

    item.className = "floating";

    item.textContent = symbols[
        Math.floor(Math.random() * symbols.length)
    ];

    item.style.left = Math.random() * 100 + "%";

    item.style.fontSize =
        (15 + Math.random() * 25) + "px";

    item.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    effects.appendChild(item);

    setTimeout(() => item.remove(), 11000);
}

// Create fewer background effects
setInterval(createFloating, 1800);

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

    // Reduced confetti count for better mobile performance
    for (let i = 0; i < 50; i++) {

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
// COUNTDOWN
// December 1, 2026 - 6:00 PM Philippine Time
// ===================================

const unlockDate = new Date(
    "2026-12-01T18:00:00+08:00"
).getTime();

let countdownInterval = null;

// ===================================
// FIND THE MATCHING HEARTS
// ===================================

const heartSymbols = [
    "💗",
    "🌸",
    "🧸",
    "🎀",
    "⭐",
    "🍓"
];

let heartCards = [];
let firstCard = null;
let secondCard = null;

let moveCount = 0;
let matchCount = 0;

let lockBoard = false;
let gameRunning = false;

let mismatchTimeout = null;

// ===================================
// START OR RESTART GAME
// ===================================

function startHeartGame() {

    const panel = document.getElementById("heartGamePanel");

    const startButton = document.getElementById("startGameButton");

    const replayButton = document.getElementById("replayGameButton");

    const reward = document.getElementById("birthdayReward");

    const message = document.getElementById("heartGameMessage");

    const grid = document.getElementById("heartGrid");

    if (!panel || !grid || !startButton || !replayButton || !reward) {
        console.error("Matching game elements are missing.");
        return;
    }

    // Cancel previous mismatch timer
    clearTimeout(mismatchTimeout);

    // Reset game values
    moveCount = 0;
    matchCount = 0;

    firstCard = null;
    secondCard = null;

    lockBoard = false;
    gameRunning = true;

    // Reset display
    panel.style.display = "block";

    startButton.style.display = "none";
    replayButton.style.display = "none";

    reward.classList.remove("show");

    document.getElementById("moveCount").textContent = "0";
    document.getElementById("matchCount").textContent = "0";

    message.textContent =
        "Find all 6 matching pairs! Good luck, Kate! 💗";

    // Create pairs
    heartCards = [...heartSymbols, ...heartSymbols];

    // Shuffle cards
    shuffleCards(heartCards);

    // Remove old cards
    grid.innerHTML = "";

    // Create new cards
    heartCards.forEach((symbol, index) => {

        const card = document.createElement("button");

        card.type = "button";

        card.className = "heart-card";

        card.dataset.symbol = symbol;

        card.dataset.index = index;

        card.setAttribute("aria-label", "Hidden card");

        card.addEventListener("click", () => {
            flipCard(card);
        });

        grid.appendChild(card);
    });
}

// ===================================
// SHUFFLE CARDS
// ===================================

function shuffleCards(array) {

    for (let i = array.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [array[i], array[j]] = [array[j], array[i]];
    }

    return array;
}

// ===================================
// FLIP CARD
// ===================================

function flipCard(card) {

    // Ignore taps if game is not active
    if (!gameRunning || lockBoard) return;

    // Ignore already revealed or matched cards
    if (
        card.classList.contains("revealed") ||
        card.classList.contains("matched")
    ) {
        return;
    }

    // Reveal the selected card
    card.classList.add("revealed");

    card.textContent = card.dataset.symbol;

    card.setAttribute(
        "aria-label",
        "Card showing " + card.dataset.symbol
    );

    // First card selection
    if (!firstCard) {

        firstCard = card;

        return;
    }

    // Second card selection
    secondCard = card;

    moveCount++;

    document.getElementById("moveCount").textContent =
        moveCount;

    checkMatch();
}

// ===================================
// CHECK IF CARDS MATCH
// ===================================

function checkMatch() {

    const message = document.getElementById("heartGameMessage");

    const isMatch =
        firstCard.dataset.symbol === secondCard.dataset.symbol;

    if (isMatch) {

        // Matching pair
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        firstCard.disabled = true;
        secondCard.disabled = true;

        matchCount++;

        document.getElementById("matchCount").textContent =
            matchCount;

        message.textContent =
            "Yay! You found a matching pair! 💕";

        resetSelectedCards();

        // Check if all pairs have been found
        if (matchCount === 6) {
            finishMatchingGame();
        }

    } else {

        // Incorrect pair
        lockBoard = true;

        message.textContent =
            "Not quite! Try another pair. 💗";

        mismatchTimeout = setTimeout(() => {

            if (firstCard) {

                firstCard.classList.remove("revealed");

                firstCard.textContent = "";

                firstCard.setAttribute("aria-label", "Hidden card");
            }

            if (secondCard) {

                secondCard.classList.remove("revealed");

                secondCard.textContent = "";

                secondCard.setAttribute("aria-label", "Hidden card");
            }

            resetSelectedCards();

        }, 800);
    }
}

// ===================================
// RESET SELECTED CARDS
// ===================================

function resetSelectedCards() {

    firstCard = null;
    secondCard = null;

    lockBoard = false;
}

// ===================================
// FINISH GAME
// ===================================

function finishMatchingGame() {

    gameRunning = false;

    const message = document.getElementById("heartGameMessage");

    const reward = document.getElementById("birthdayReward");

    const replayButton = document.getElementById("replayGameButton");

    message.textContent =
        "YOU DID IT, KATE! 🏆 You found all 6 matching pairs! 💗";

    reward.classList.add("show");

    replayButton.style.display = "inline-block";
}

// ===================================
// COUNTDOWN UPDATE
// ===================================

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

    // Birthday surprise is unlocked
    if (distance <= 0) {

        countdownScreen.style.display = "none";

        if (countdownInterval !== null) {
            clearInterval(countdownInterval);
        }

        if (gameRunning) {

            gameRunning = false;

            clearTimeout(mismatchTimeout);

        }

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

    daysElement.textContent = String(days).padStart(2, "0");

    hoursElement.textContent = String(hours).padStart(2, "0");

    minutesElement.textContent = String(minutes).padStart(2, "0");

    secondsElement.textContent = String(seconds).padStart(2, "0");
}

// ===================================
// START COUNTDOWN
// ===================================

updateCountdown();

countdownInterval = setInterval(updateCountdown, 1000);

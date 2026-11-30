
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
// COUNTDOWN
// December 1, 2026 - 6:00 PM Philippine Time
// ===================================

const unlockDate = new Date(
    "2026-12-01T18:00:00+08:00"
).getTime();

let countdownInterval = null;

// ===================================
// BIRTHDAY ARCADE GAME
// ===================================

let heartScore = 0;
let heartTimeLeft = 60;
let heartCombo = 0;
let gameRunning = false;
let currentGameLevel = 1;

let gameSpawnInterval = null;
let gameTimerInterval = null;

const winningScore = 30;

// Start or restart the game
function startHeartGame() {
    const panel = document.getElementById("heartGamePanel");
    const arena = document.getElementById("heartArena");
    const startButton = document.getElementById("startGameButton");
    const replayButton = document.getElementById("replayGameButton");
    const message = document.getElementById("heartGameMessage");
    const reward = document.getElementById("birthdayReward");

    if (
        !panel ||
        !arena ||
        !startButton ||
        !replayButton ||
        !message ||
        !reward
    ) {
        console.error("Birthday Arcade elements are missing.");
        return;
    }

    // Stop previous game timers
    clearInterval(gameSpawnInterval);
    clearInterval(gameTimerInterval);

    heartScore = 0;
    heartTimeLeft = 60;
    heartCombo = 0;
    currentGameLevel = 1;
    gameRunning = true;

    arena.innerHTML = "";
    panel.style.display = "block";

    startButton.style.display = "none";
    replayButton.style.display = "none";
    reward.classList.remove("show");

    document.getElementById("heartScore").textContent = "0";
    document.getElementById("heartTime").textContent = "60";
    document.getElementById("heartCombo").textContent = "Combo: 0";
    document.getElementById("heartLevel").textContent = "Level 1: Sweet";

    message.textContent =
        "Catch pink and golden hearts. Avoid the broken ones! 💗";

    // First heart appears immediately
    createHeart();

    // Start spawning hearts
    gameSpawnInterval = setInterval(createHeart, 750);

    // Start the 60-second timer
    gameTimerInterval = setInterval(() => {
        if (!gameRunning) return;

        heartTimeLeft--;

        document.getElementById("heartTime").textContent =
            heartTimeLeft;

        if (heartTimeLeft <= 0) {
            finishHeartGame(false);
        }
    }, 1000);
}

// Determine game difficulty
function getGameLevel() {
    if (heartScore >= 20) {
        return {
            number: 3,
            name: "Level 3: Love Expert",
            speed: 1.5,
            spawn: 500
        };
    }

    if (heartScore >= 10) {
        return {
            number: 2,
            name: "Level 2: Heart Hunter",
            speed: 1.2,
            spawn: 620
        };
    }

    return {
        number: 1,
        name: "Level 1: Sweet",
        speed: 1,
        spawn: 750
    };
}

// Update difficulty only when the player reaches a new level
function updateGameDifficulty() {
    const level = getGameLevel();

    document.getElementById("heartLevel").textContent =
        level.name;

    if (level.number !== currentGameLevel) {
        currentGameLevel = level.number;

        clearInterval(gameSpawnInterval);

        gameSpawnInterval = setInterval(
            createHeart,
            level.spawn
        );

        document.getElementById("heartGameMessage").textContent =
            "LEVEL UP! " + level.name + " 🔥";
    }
}

// Create a falling heart
function createHeart() {
    if (!gameRunning) return;

    const arena = document.getElementById("heartArena");

    if (!arena) return;

    const hint = arena.querySelector(".arena-hint");

    if (hint) {
        hint.remove();
    }

    const heart = document.createElement("button");

    heart.type = "button";
    heart.className = "heart-target";

    const random = Math.random();

    let points = 1;
    let type = "pink";

    // 15% chance for golden heart
    if (random < 0.15) {
        heart.textContent = "💛";
        heart.classList.add("golden");
        points = 3;
        type = "golden";
    }

    // 10% chance for broken heart
    else if (random < 0.25) {
        heart.textContent = "💔";
        heart.classList.add("broken");
        points = -2;
        type = "broken";
    }

    // Normal pink heart
    else {
        const pinkHearts = ["💗", "💕", "💖", "💘", "❤️"];

        heart.textContent =
            pinkHearts[Math.floor(Math.random() * pinkHearts.length)];
    }

    // Random horizontal position
    const maxLeft = Math.max(0, arena.clientWidth - 44);

    heart.style.left = Math.random() * maxLeft + "px";

    // Faster falling speed as the player levels up
    const level = getGameLevel();

    const fallDuration = Math.max(
        1.3,
        (3.1 - Math.random() * 0.5) / level.speed
    );

    heart.style.animationDuration = fallDuration + "s";

    // Catch heart
    heart.addEventListener("click", () => {
        if (!gameRunning || !heart.isConnected) return;

        heart.remove();

        const message = document.getElementById("heartGameMessage");

        if (type === "broken") {
            heartScore = Math.max(0, heartScore + points);
            heartCombo = 0;

            message.textContent =
                "Oops! Broken heart! -2 points 💔";
        } else {
            heartScore += points;
            heartCombo++;

            if (type === "golden") {
                message.textContent =
                    "GOLDEN HEART! +3 points! 🌟";
            } else {
                message.textContent =
                    "Nice catch! 💗";
            }

            // Combo bonus every 5 consecutive good catches
            if (heartCombo > 0 && heartCombo % 5 === 0) {
                heartScore += 5;

                message.textContent =
                    "AMAZING! 5 COMBO BONUS! +5 points! 🔥";
            }
        }

        // Update score and combo display
        document.getElementById("heartScore").textContent =
            heartScore;

        document.getElementById("heartCombo").textContent =
            "Combo: " + heartCombo;

        // Animate score
        const scoreElement = document.getElementById("heartScore");

        scoreElement.classList.remove("score-pop");

        void scoreElement.offsetWidth;

        scoreElement.classList.add("score-pop");

        // Check for level changes
        updateGameDifficulty();

        // Check winning condition
        if (heartScore >= winningScore) {
            finishHeartGame(true);
        }
    });

    // Remove heart when it reaches the bottom
    heart.addEventListener("animationend", () => {
        heart.remove();
    });

    arena.appendChild(heart);
}

// End the game
function finishHeartGame(won, customMessage = null) {
    if (!gameRunning) return;

    gameRunning = false;

    clearInterval(gameSpawnInterval);
    clearInterval(gameTimerInterval);

    const arena = document.getElementById("heartArena");
    const message = document.getElementById("heartGameMessage");
    const replayButton = document.getElementById("replayGameButton");
    const reward = document.getElementById("birthdayReward");

    if (arena) {
        arena.innerHTML = "";
    }

    if (customMessage) {
        message.textContent = customMessage;
    }

    else if (won) {
        message.textContent =
            "YOU DID IT, KATE! 30 POINTS! You're a Heart Champion! 🏆💗";

        if (reward) {
            reward.classList.add("show");
        }

        // Celebration animation
        for (let i = 0; i < 12; i++) {
            setTimeout(createGameCelebrationHeart, i * 120);
        }
    }

    else {
        message.textContent =
            "Time's up! You scored " + heartScore +
            " points. Give it another try, Kate! 💕";
    }

    if (replayButton) {
        replayButton.style.display = "inline-block";
    }
}

// Celebration hearts after winning
function createGameCelebrationHeart() {
    const item = document.createElement("div");

    item.textContent = ["💗", "💖", "💕", "✨"][
        Math.floor(Math.random() * 4)
    ];

    item.style.position = "fixed";
    item.style.left = Math.random() * 90 + "vw";
    item.style.top = Math.random() * 80 + "vh";
    item.style.fontSize = "28px";
    item.style.pointerEvents = "none";
    item.style.zIndex = "10000";
    item.style.animation = "float 1.5s ease forwards";

    document.body.appendChild(item);

    setTimeout(() => item.remove(), 1600);
}

// ===================================
// UPDATE COUNTDOWN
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
            finishHeartGame(
                false,
                "Your birthday surprise is ready! 💗"
            );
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

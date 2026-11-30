
let currentPage = 1;

// Switch between pages
function nextPage(pageNumber) {
    const current = document.querySelector(".page.active");

    if (current) {
        current.classList.remove("active");
    }

    const next = document.getElementById("page" + pageNumber);
    next.classList.add("active");

    currentPage = pageNumber;

    // Pause video when leaving its page
    if (pageNumber !== 4) {
        document.querySelector("video").pause();
    }
}

// Open the birthday letter
function openLetter() {
    document.getElementById("letter").classList.toggle("open");
}

// Floating hearts and stars
const symbols = ["💗", "💕", "✨", "🌸", "💖"];

function createFloating() {
    const item = document.createElement("div");

    item.className = "floating";
    item.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    item.style.left = Math.random() * 100 + "%";
    item.style.fontSize = (15 + Math.random() * 25) + "px";
    item.style.animationDuration = (5 + Math.random() * 5) + "s";

    document.getElementById("effects").appendChild(item);

    setTimeout(() => item.remove(), 11000);
}

setInterval(createFloating, 600);

// Birthday celebration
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

        piece.style.animationDuration = (2 + Math.random() * 3) + "s";
        piece.style.animationDelay = Math.random() * 1.5 + "s";

        document.body.appendChild(piece);

        setTimeout(() => piece.remove(), 6000);
    }
}

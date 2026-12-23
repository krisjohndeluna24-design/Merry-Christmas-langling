const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const musicText = document.getElementById("musicText");

const startButton = document.getElementById("startButton");
const envelope = document.getElementById("envelope");
const envelopeWrapper = document.getElementById("envelopeWrapper");

const tapInstruction = document.getElementById("tapInstruction");
const readButton = document.getElementById("readButton");

const hugSection = document.getElementById("hugSection");
const hugButton = document.getElementById("hugButton");
const hugMessage = document.getElementById("hugMessage");

const finalSection = document.getElementById("finalSection");
const replayButton = document.getElementById("replayButton");

const flowerMessage = document.getElementById("flowerMessage");

/* ==============================
   MUSIC FUNCTION
============================== */

let musicStarted = false;

async function playMusic() {
    try {
        music.volume = 0.35;
        await music.play();

        musicStarted = true;
        musicText.textContent = "Music On ♡";
    } catch (error) {
        musicText.textContent = "Tap for Music";
        console.log("Music could not play:", error);
    }
}

function pauseMusic() {
    music.pause();
    musicText.textContent = "Music Off";
}

musicButton.addEventListener("click", async () => {
    if (music.paused) {
        await playMusic();
    } else {
        pauseMusic();
    }
});

/* ==============================
   START BUTTON
============================== */

startButton.addEventListener("click", () => {
    document.getElementById("letterSection").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    startButton.textContent = "Your little surprise awaits ♡";
});

/* ==============================
   OPEN ENVELOPE
============================== */

let envelopeOpened = false;

function openLetter() {
    if (envelopeOpened) return;

    envelopeOpened = true;

    envelope.classList.add("open");

    tapInstruction.textContent =
        "A little letter, especially for you. ♡";

    // Start the music when the letter is opened.
    if (!musicStarted) {
        playMusic();
    }

    // Show the continue button.
    setTimeout(() => {
        readButton.classList.remove("hidden");
        readButton.textContent = "Continue ♡";
    }, 1400);

    // Create a burst of hearts.
    createHeartBurst(
        window.innerWidth / 2,
        window.innerHeight / 2
    );
}

envelopeWrapper.addEventListener("click", openLetter);

envelopeWrapper.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLetter();
    }
});

// Make the envelope accessible using the keyboard.
envelopeWrapper.setAttribute("role", "button");
envelopeWrapper.setAttribute("tabindex", "0");
envelopeWrapper.setAttribute("aria-label", "Open the Christmas letter for Riyami");

/* ==============================
   CONTINUE AFTER READING
============================== */

readButton.addEventListener("click", () => {
    hugSection.classList.remove("hidden");

    hugSection.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    readButton.classList.add("hidden");
});

/* ==============================
   HUG BUTTON
============================== */

let hugSent = false;

hugButton.addEventListener("click", () => {
    if (hugSent) return;

    hugSent = true;

    hugMessage.textContent = "Sending the biggest Christmas hug to you, palangga! ❄️";

    createHeartBurst(
        window.innerWidth / 2,
        window.innerHeight / 2
    );

    hugButton.textContent = "A Christmas hug just for you! ❄️";

    setTimeout(() => {
        finalSection.classList.remove("hidden");

        finalSection.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }, 1800);
});

/* ==============================
   FLOATING HEARTS
============================== */

function createHeartBurst(x, y) {
    const hearts = ["❄", "✦", "💙", "🤍", "✨", "🎄"];

    for (let i = 0; i < 18; i++) {
        const heart = document.createElement("div");

        heart.className = "floating-heart";
        heart.textContent =
            hearts[Math.floor(Math.random() * hearts.length)];

        heart.style.left =
            (x + (Math.random() - 0.5) * 220) + "px";

        heart.style.top =
            (y + (Math.random() - 0.5) * 100) + "px";

        heart.style.animationDuration =
            (1.5 + Math.random() * 1.5) + "s";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 3000);
    }
}

/* ==============================
   CLICKABLE FLOWERS
============================== */

const flowers = document.querySelectorAll(".flower");

let flowerTimeout;

flowers.forEach((flower) => {
    flower.addEventListener("click", () => {
        const message = flower.dataset.message;

        flowerMessage.textContent = message;
        flowerMessage.classList.add("show");

        createHeartBurst(
            window.innerWidth / 2,
            window.innerHeight - 100
        );

        clearTimeout(flowerTimeout);

        flowerTimeout = setTimeout(() => {
            flowerMessage.classList.remove("show");
        }, 2500);
    });
});

/* ==============================
   FALLING FLOWER PETALS
============================== */

const petalsContainer = document.getElementById("petals");

const petalSymbols = ["❄", "❅", "✦", "🤍", "✨"];

function createPetal() {
    const petal = document.createElement("div");

    petal.className = "petal";

    petal.textContent =
        petalSymbols[
            Math.floor(Math.random() * petalSymbols.length)
        ];

    petal.style.left = Math.random() * 100 + "vw";

    petal.style.fontSize =
        (12 + Math.random() * 15) + "px";

    petal.style.animationDuration =
        (7 + Math.random() * 8) + "s";

    petal.style.opacity =
        (0.3 + Math.random() * 0.6);

    petalsContainer.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 16000);
}

// Let soft snow fall continuously.
setInterval(createPetal, 450);

/* ==============================
   RANDOM SPARKLES
============================== */

const sparklesContainer =
    document.getElementById("sparkles");

function createSparkle() {
    const sparkle = document.createElement("div");

    sparkle.className = "sparkle";
    sparkle.textContent = "✦";

    sparkle.style.left = Math.random() * 100 + "vw";
    sparkle.style.top = Math.random() * 100 + "vh";

    sparkle.style.fontSize =
        (8 + Math.random() * 12) + "px";

    sparkle.style.animationDelay =
        Math.random() * 2 + "s";

    sparklesContainer.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 4000);
}

setInterval(createSparkle, 600);

/* ==============================
   REPLAY THE EXPERIENCE
============================== */

replayButton.addEventListener("click", () => {
    envelope.classList.remove("open");

    envelopeOpened = false;
    hugSent = false;

    hugSection.classList.add("hidden");
    finalSection.classList.add("hidden");

    readButton.classList.add("hidden");

    hugMessage.textContent = "";
    hugButton.textContent = "Send a little hug ♡";

    tapInstruction.textContent =
        "Tap the envelope to open your Christmas letter ❄";

    document.getElementById("welcome").scrollIntoView({
        behavior: "smooth"
    });
});
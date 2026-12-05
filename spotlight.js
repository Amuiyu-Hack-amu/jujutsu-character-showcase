const spotlightProfiles = [
    {
        name: "Satoru Gojo",
        role: "THE STRONGEST SORCERER",
        description: "A brilliant, playful teacher who wants his students to be strong enough to reshape jujutsu society.",
        quote: "“The future belongs to the ones who are still growing.”",
        image: "https://jujutsukaisen.jp/images/chara_category1/chara_detail7.png"
    },
    {
        name: "Toge Inumaki",
        role: "THE CURSED SPEECH USER",
        description: "A thoughtful student who chooses his words carefully so his cursed speech cannot hurt the people around him.",
        quote: "“Words can be dangerous. I choose mine with care.”",
        image: "https://jujutsukaisen.jp/images/chara_category1/chara_detail5.png"
    },
    {
        name: "Yuji Itadori",
        role: "THE VESSEL",
        description: "A kind-hearted first-year whose extraordinary strength is matched by his determination to protect others.",
        quote: "“Even when it's hard, I want to do the right thing.”",
        image: "https://jujutsukaisen.jp/images/chara_shimetsu/chara_detail1.png"
    },
    {
        name: "Megumi Fushiguro",
        role: "THE SHADOW TECHNIQUE USER",
        description: "A serious, strategic sorcerer who uses the Ten Shadows Technique and fights to protect the people he chooses.",
        quote: "“I choose who I protect—and I won't turn away.”",
        image: "https://jujutsukaisen.jp/images/chara_shimetsu/chara_detail2.png"
    },
    {
        name: "Ryomen Sukuna",
        role: "THE KING OF CURSES",
        description: "An ancient curse of terrifying power, sharing Yuji's body while pursuing his own ruthless ambitions.",
        quote: "“Power bows to no one.”",
        image: "https://jujutsukaisen.jp/images/chara_category4/chara_detail99.png"
    },
    {
        name: "Kasumi Miwa",
        role: "THE KYOTO STUDENT",
        description: "An earnest Kyoto Jujutsu High student who keeps working hard, even when she feels ordinary beside her classmates.",
        quote: "“I'll keep moving forward, one step at a time.”",
        image: "https://jujutsukaisen.jp/images/chara_category2/chara_detail5.png"
    }
];

const spotlight = document.getElementById("spotlight");
const spotlightRole = document.getElementById("spotlight-role");
const spotlightName = document.getElementById("spotlight-name");
const spotlightDescription = document.getElementById("spotlight-description");
const spotlightQuote = document.getElementById("spotlight-quote-text");
const spotlightQuoteCredit = document.getElementById("spotlight-quote-credit");
const spotlightImage = document.getElementById("spotlight-image");
const spotlightIndex = document.getElementById("spotlight-index");
const spotlightDots = document.getElementById("spotlight-dots");
const spotlightPrevious = document.getElementById("spotlight-previous");
const spotlightNext = document.getElementById("spotlight-next");
const spotlightToggle = document.getElementById("spotlight-toggle");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let currentSpotlight = 0;
let rotationTimer;
let transitionTimer;
let isPlaying = !reducedMotion.matches;

function updateRotationButton() {
    spotlightToggle.textContent = isPlaying ? "Pause" : "Play";
    spotlightToggle.setAttribute("aria-label", isPlaying ? "Pause automatic rotation" : "Start automatic rotation");
    spotlightToggle.setAttribute("aria-pressed", String(isPlaying));
}

function syncRotation() {
    window.clearInterval(rotationTimer);
    if (isPlaying && !document.hidden) {
        rotationTimer = window.setInterval(() => {
            showSpotlight(currentSpotlight + 1);
        }, 6500);
    }
    updateRotationButton();
}

function showSpotlight(index) {
    currentSpotlight = (index + spotlightProfiles.length) % spotlightProfiles.length;
    const profile = spotlightProfiles[currentSpotlight];

    document.querySelectorAll(".spotlight-copy, .spotlight-portrait").forEach(element => {
        element.classList.add("is-changing");
    });
    window.clearTimeout(transitionTimer);

    spotlightRole.textContent = profile.role;
    spotlightName.textContent = profile.name;
    spotlightDescription.textContent = profile.description;
    spotlightQuote.textContent = profile.quote;
    spotlightQuoteCredit.textContent = `— ${profile.name}`;
    spotlightImage.src = profile.image;
    spotlightImage.alt = profile.name;
    spotlightIndex.textContent = `${String(currentSpotlight + 1).padStart(2, "0")} / ${String(spotlightProfiles.length).padStart(2, "0")}`;

    Array.from(spotlightDots.children).forEach((dot, dotIndex) => {
        if (dotIndex === currentSpotlight) {
            dot.setAttribute("aria-current", "true");
        } else {
            dot.removeAttribute("aria-current");
        }
    });

    transitionTimer = window.setTimeout(() => {
        document.querySelectorAll(".spotlight-copy, .spotlight-portrait").forEach(element => {
            element.classList.remove("is-changing");
        });
    }, 220);
}

spotlightProfiles.forEach((profile, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Show ${profile.name}`);
    dot.addEventListener("click", () => {
        showSpotlight(index);
        syncRotation();
    });
    spotlightDots.append(dot);
});

spotlightPrevious.addEventListener("click", () => {
    showSpotlight(currentSpotlight - 1);
    syncRotation();
});

spotlightNext.addEventListener("click", () => {
    showSpotlight(currentSpotlight + 1);
    syncRotation();
});

spotlightToggle.addEventListener("click", () => {
    isPlaying = !isPlaying;
    syncRotation();
});

spotlight.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") {
        showSpotlight(currentSpotlight - 1);
        syncRotation();
    } else if (event.key === "ArrowRight") {
        showSpotlight(currentSpotlight + 1);
        syncRotation();
    }
});

document.addEventListener("visibilitychange", syncRotation);
reducedMotion.addEventListener("change", event => {
    if (event.matches) {
        isPlaying = false;
        syncRotation();
    }
});

showSpotlight(currentSpotlight);
syncRotation();

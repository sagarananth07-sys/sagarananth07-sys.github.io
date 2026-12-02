// Smooth reveal animation when sections enter the screen

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(".section, .contact-section").forEach(section => {
    section.classList.add("reveal");
    observer.observe(section);
});


// ===== NEW: Flipping text card =====

const words = [
    "Aspiring Developer",
    "Video Editor",
    "BCA Student",
    "C# Learner",
    "Web Builder"
];

const flipCard = document.getElementById("flipCard");
const flipText = document.getElementById("flipText");
const flipCount = document.getElementById("flipCount");
let wordIndex = 0;

function showNextWord() {
    // step 1: the old page flips up and away
    flipCard.classList.add("flip-out");

    // step 2: after it is gone, change the word and flip the new page in
    setTimeout(() => {
        wordIndex = (wordIndex + 1) % words.length;
        flipText.textContent = words[wordIndex];
        flipCount.textContent = "0" + (wordIndex + 1) + " / 0" + words.length;

        flipCard.classList.remove("flip-out");
        flipCard.classList.add("flip-in");

        // step 3: clean up the class when the animation is over
        setTimeout(() => flipCard.classList.remove("flip-in"), 450);
    }, 450);
}

// change the word every 2.8 seconds
setInterval(showNextWord, 2800);


// ===== NEW: Doors open and close on click =====

document.querySelectorAll(".door").forEach(door => {
    door.addEventListener("click", () => {
        const isOpen = door.classList.toggle("open");
        door.setAttribute("aria-expanded", isOpen);
    });
});

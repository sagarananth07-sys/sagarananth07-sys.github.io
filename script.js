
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

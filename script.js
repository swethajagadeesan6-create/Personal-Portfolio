// ===================================
// SCROLL REVEAL ANIMATION
// ===================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
});


// Observe existing reveal elements

document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right"
).forEach((element) => {

    observer.observe(element);

});


// ===================================
// STAGGER CARD ANIMATION
// ===================================

document.querySelectorAll(".grid").forEach((grid) => {

    Array.from(grid.children).forEach((card, index) => {

        card.classList.add("reveal");

        card.style.transitionDelay = `${index * 0.15}s`;

        observer.observe(card);

    });

});


// ===================================
// CHARACTER DIRECTION CONTROL
// ===================================

const character = document.getElementById("swethaCharacter");

const characterContainer = document.getElementById("characterContainer");

if (character && characterContainer) {

    const images = {
        normal: "image/swetha-desk.png",
        up: "image/swetha-up.png",
        down: "image/swetha-down.png",
        left: "image/swetha-left.png",
        right: "image/swetha-right.png"
    };

    // Preload images

    Object.values(images).forEach((src) => {

        const img = new Image();
        img.src = src;

    });

    // Change character direction

    characterContainer.addEventListener("mousemove", (event) => {

        const rect = characterContainer.getBoundingClientRect();

        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const differenceX = event.clientX - centerX;
        const differenceY = event.clientY - centerY;

        const threshold = 25;

        if (Math.abs(differenceX) > Math.abs(differenceY)) {

            if (differenceX > threshold) {
                character.src = images.right;
            }

            else if (differenceX < -threshold) {
                character.src = images.left;
            }

        }

        else {

            if (differenceY > threshold) {
                character.src = images.down;
            }

            else if (differenceY < -threshold) {
                character.src = images.up;
            }

        }

    });

    // Reset character

    characterContainer.addEventListener("mouseleave", () => {

        character.src = images.normal;

    });

}


// ===================================
// SUBTLE SCROLL MOTION
// ===================================

let ticking = false;

window.addEventListener("scroll", () => {

    if (!ticking) {

        requestAnimationFrame(() => {

            const heroImage = document.querySelector(".hero-image");

            if (heroImage && window.innerWidth > 900) {

                const movement = Math.min(window.scrollY * 0.08, 35);

                heroImage.style.translate = `0 ${movement}px`;

            }

            ticking = false;

        });

        ticking = true;

    }

});


// ===================================
// RESET ON RESIZE
// ===================================

window.addEventListener("resize", () => {

    const heroImage = document.querySelector(".hero-image");

    if (heroImage && window.innerWidth <= 900) {
        heroImage.style.translate = "0 0";
    }

});
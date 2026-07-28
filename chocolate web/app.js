// ===========================
// MOBILE MENU
// ===========================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});


// ===========================
// STICKY NAVBAR EFFECT
// ===========================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        navbar.style.padding = "14px 8%";
        navbar.style.background = "rgba(28,17,13,.95)";
        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.35)";

    } else {

        navbar.style.padding = "18px 8%";
        navbar.style.background = "rgba(43,27,23,.75)";
        navbar.style.boxShadow = "none";

    }

});


// ===========================
// BACK TO TOP BUTTON
// ===========================

const topBtn = document.createElement("button");

topBtn.id = "topBtn";

topBtn.innerHTML = "↑";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// ===========================
// SCROLL REVEAL
// ===========================

const revealElements = document.querySelectorAll(
".card, .category, .about, .testimonial-box, .gallery-container img, .contact form"
);

const reveal = () => {

    const trigger = window.innerHeight * 0.85;

    revealElements.forEach(el => {

        const top = el.getBoundingClientRect().top;

        if (top < trigger) {

            el.classList.add("fade-up");

        }

    });

};

window.addEventListener("scroll", reveal);

reveal();


// ===========================
// PRODUCT CARD EFFECT
// ===========================

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        card.style.background =
        `radial-gradient(circle at ${x}px ${y}px,
        rgba(212,175,55,.28),
        #4b2e27 60%)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.background = "#4b2e27";

    });

});


// ===========================
// GALLERY ZOOM
// ===========================

const galleryImages = document.querySelectorAll(".gallery img");

galleryImages.forEach(img => {

    img.addEventListener("click", () => {

        img.classList.toggle("zoom");

    });

});


// ===========================
// CONTACT FORM
// ===========================

const form = document.querySelector("form");

form.addEventListener("submit", (e) => {

    e.preventDefault();

    const name = form.querySelector("input[type='text']").value.trim();

    const email = form.querySelector("input[type='email']").value.trim();

    const message = form.querySelector("textarea").value.trim();

    if (name === "" || email === "" || message === "") {

        alert("Please fill in all fields.");

        return;

    }

    alert("🍫 Thank you! Your message has been sent.");

    form.reset();

});


// ===========================
// BUTTON CLICK ANIMATION
// ===========================

document.querySelectorAll("button").forEach(button => {

    button.addEventListener("click", function () {

        this.style.transform = "scale(.92)";

        setTimeout(() => {

            this.style.transform = "scale(1)";

        }, 150);

    });

});


// ===========================
// SMOOTH SCROLL
// ===========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


// ===========================
// HERO TEXT TYPING EFFECT
// ===========================

const heading = document.querySelector(".hero-content h1");

const text = heading.innerText;

heading.innerText = "";

let index = 0;

function typeEffect() {

    if (index < text.length) {

        heading.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeEffect, 70);

    }

}

window.addEventListener("load", typeEffect);


// ===========================
// CONSOLE MESSAGE
// ===========================

console.log("🍫 Choco Bliss Website Loaded Successfully!");
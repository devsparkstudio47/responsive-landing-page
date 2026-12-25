// Mobile Navigation

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});


// Add to Cart

const cartButtons = document.querySelectorAll(".cart-button");

cartButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        alert("Thank you! Your product has been added to your cart. 💗");
    });
});


// Contact Form

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    alert("Thank you for contacting Glow & Bloom! 💗");

    contactForm.reset();
});
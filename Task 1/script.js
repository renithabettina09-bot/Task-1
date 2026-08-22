// ================= NAVIGATION MENU =================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }
});


// Close mobile menu after clicking a link

const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {

    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";
    });

});


// ================= ORDER BUTTON =================

function orderCoffee(coffeeName) {

    alert(
        "☕ " + coffeeName +
        " added to your order!\n\nThank you for choosing Bean & Brew."
    );

}


// ================= CONTACT FORM =================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    alert(
        "Thank you, " + name +
        "! ☕\n\nYour message has been sent successfully."
    );

    contactForm.reset();

});


// ================= SCROLL EFFECT =================

window.addEventListener("scroll", function () {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.background = "rgba(29, 18, 12, 0.95)";
    } else {
        header.style.background = "transparent";
    }

});
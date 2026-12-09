
// MOBILE MENU 
const menuIcon = document.getElementById("menu-icon");
const navbar = document.querySelector(".navbar");
if (menuIcon && navbar) {
    menuIcon.addEventListener("click", () => {
        menuIcon.classList.toggle("bx-x");
        navbar.classList.toggle("active");

    });

}

// CLOSE MENU AFTER CLICK 
const navLinks = document.querySelectorAll(".navbar a");
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        menuIcon.classList.remove("bx-x");
        navbar.classList.remove("active");
    });
});

// CHANGING TEXT
const multipleText = document.querySelector(".multiple-text");
const textArray = [
    "Bodybuilding",
    "Weight Loss",
    "Strength Training",
    "Muscle Building",
    "Fitness Training"
];

let textIndex = 0;
if (multipleText) {
    setInterval(() => {
        textIndex++;
        if (textIndex >= textArray.length) {
            textIndex = 0;
        }
        multipleText.textContent = textArray[textIndex];

    }, 2000);
}
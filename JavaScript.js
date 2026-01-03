const hamburgerMenu = document.querySelector("#hamburgerMenu");
const headerLinks = document.querySelector("#HeaderLinks");

const form = document.querySelector("#contactForm");

hamburgerMenu.addEventListener("click", function() { //Click on hamburger menu
    hamburgerMenu.classList.toggle("active");
    headerLinks.classList.toggle("active");
});

document.querySelectorAll(".HeaderLink").forEach(a => { //Click on one header link
    a.addEventListener("click", function() {
        hamburgerMenu.classList.remove("active");
        headerLinks.classList.remove("active");
    })
});

form.addEventListener("submit", function (e) {
    e.preventDefault();
});


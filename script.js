// MOBILE NAVIGATION

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

menuButton.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    menuButton.textContent =
        navLinks.classList.contains("show") ? "✕" : "☰";

});

document.querySelectorAll("#navLinks a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");
        menuButton.textContent = "☰";

    });

});


// DARK MODE

const themeButton = document.getElementById("themeButton");

if (localStorage.getItem("portfolioTheme") === "dark") {

    document.body.classList.add("dark-mode");
    themeButton.textContent = "☀";

}

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        localStorage.setItem("portfolioTheme", "dark");
        themeButton.textContent = "☀";

    } else {

        localStorage.setItem("portfolioTheme", "light");
        themeButton.textContent = "☾";

    }

});


// PROJECT FILTER

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const filter = button.getAttribute("data-filter");

        projectCards.forEach(function (card) {

            const category = card.getAttribute("data-category");

            if (filter === "all" || filter === category) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

});


// PROJECT POPUP

const modal = document.getElementById("projectModal");
const projectButtons = document.querySelectorAll(".project-btn");
const closeModal = document.getElementById("closeModal");

projectButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        document.getElementById("modalTitle").textContent =
            button.getAttribute("data-title");

        document.getElementById("modalDescription").textContent =
            button.getAttribute("data-description");

        document.getElementById("modalTechnologies").textContent =
            button.getAttribute("data-tech");

        modal.style.display = "flex";

    });

});

closeModal.addEventListener("click", function () {
    modal.style.display = "none";
});

window.addEventListener("click", function (event) {

    if (event.target === modal) {
        modal.style.display = "none";
    }

});


// SCROLL PROGRESS AND BACK TO TOP

window.addEventListener("scroll", function () {

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    document.getElementById("progressBar").style.width =
        progress + "%";

    const topButton = document.getElementById("topButton");

    if (scrollTop > 300) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }

});


// BACK TO TOP

document.getElementById("topButton").addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
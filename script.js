const button = document.querySelector(".menu-toggle");
const menu = document.querySelector("#nav-menu");

button.addEventListener("click", function () {
    const isOpen = menu.classList.toggle("open");
    button.textContent = isOpen ? "×" : "☰";
    button.setAttribute("aria-expanded", isOpen);
});
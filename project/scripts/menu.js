const menuButton = document.querySelector("#menu-button");
const siteNav = document.querySelector("#site-nav");

menuButton.addEventListener("click", () => {
    const open = siteNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", open);
});

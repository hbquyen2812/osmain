import { showDialog, openContact } from "./dialog";

const navToggle = document.getElementById("nav-toggle");
const navbar = document.getElementById("site-nav");
const searchDialog = document.getElementById("search-dialog");
const searchForm = document.getElementById("search-form");

function closeNav(returnFocus = false) {
    navbar.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    if (returnFocus) navToggle.focus();
}

navToggle.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
});

navbar.addEventListener("click", event => {
    if (event.target.closest("a, button")) closeNav();
});

document.addEventListener("click", event => {
    if (!navbar.contains(event.target) && !navToggle.contains(event.target)) closeNav();
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && navbar.classList.contains("is-open")) closeNav(true);
});

window.matchMedia("(min-width: 768px)").addEventListener("change", event => {
    if (event.matches) closeNav();
});

document.getElementById("search-toggle").addEventListener("click", () => {
    closeNav();
    showDialog(searchDialog);
    document.getElementById("search-keyword").focus();
});

function searchHomes(keyword, status) {
    const section = document.getElementById("featured");
    if (!section) {
        openContact(status === "rent" ? "Find a home to rent" : "Find your next home");
        return;
    }
    document.dispatchEvent(new CustomEvent("houzing:search", { detail: { keyword, status } }));
    section.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
}

searchForm.addEventListener("submit", event => {
    event.preventDefault();
    const keyword = document.getElementById("search-keyword").value.trim();
    const status = document.getElementById("search-status").value;
    searchDialog.close();
    searchHomes(keyword, status);
});

document.addEventListener("click", event => {
    if (!(event.target instanceof Element)) return;
    const trigger = event.target.closest("[data-search-type]");
    if (!trigger) return;
    event.preventDefault();
    searchForm.reset();
    document.getElementById("search-status").value = trigger.dataset.searchType;
    searchHomes("", trigger.dataset.searchType);
});

const navLinks = [...document.querySelectorAll(".nav-link")];
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const activeLink = navLinks.find(link => link.hash === "#" + entry.target.id);
        if (!activeLink) return;
        navLinks.forEach(link => link.removeAttribute("aria-current"));
        activeLink.setAttribute("aria-current", "page");
    });
}, { rootMargin: "-15% 0px -60% 0px" });
["home", "about", "featured", "news", "contact"].forEach(id => {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
});

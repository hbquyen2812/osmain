import { showDialog } from "./dialog";

const viewAll = document.getElementById("view-all-news");
const label = document.getElementById("view-all-label");
const extraCards = [...document.querySelectorAll(".news-card")].slice(6);

viewAll.addEventListener("click", () => {
    const expanded = viewAll.getAttribute("aria-expanded") !== "true";
    viewAll.setAttribute("aria-expanded", String(expanded));
    label.textContent = expanded ? "View Less" : "View All";
    extraCards.forEach(card => card.hidden = !expanded);
});

document.querySelector(".news-cards").addEventListener("click", event => {
    if (!(event.target instanceof Element)) return;
    const trigger = event.target.closest("[data-news]");
    if (!trigger) return;
    const card = trigger.closest(".news-card");
    document.getElementById("news-dialog-title").textContent = card.dataset.title;
    document.getElementById("news-dialog-meta").textContent = card.querySelector(".news-meta").textContent.trim() + " · " + card.querySelector("time").textContent.trim();
    const image = document.getElementById("news-dialog-image");
    image.src = card.querySelector("img").src;
    image.alt = card.querySelector("img").alt;
    const paragraphs = [...card.querySelector(".news-fulltext").children].map(paragraph => paragraph.cloneNode(true));
    document.getElementById("news-dialog-body").replaceChildren(...paragraphs);
    showDialog(document.getElementById("news-dialog"));
});

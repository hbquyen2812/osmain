import { showDialog } from "./dialog";

const cards = [...document.querySelectorAll(".listing-card")];
const clearButton = document.getElementById("clear-filters");
const emptyMessage = document.getElementById("listing-empty");
const results = document.getElementById("listing-results");

function filterProperties(keyword, status) {
    const query = keyword.toLowerCase();
    let count = 0;
    cards.forEach(card => {
        const matchesText = (card.dataset.title + " " + card.dataset.location).toLowerCase().includes(query);
        const matchesStatus = status === "all" || card.dataset.status === status;
        card.hidden = !matchesText || !matchesStatus;
        if (!card.hidden) count++;
    });
    emptyMessage.hidden = count !== 0;
    clearButton.hidden = !query && status === "all";
    results.textContent = "Showing " + count + " of " + cards.length + " properties.";
}

document.addEventListener("houzing:search", event => filterProperties(event.detail.keyword, event.detail.status));

clearButton.addEventListener("click", () => {
    document.getElementById("search-form").reset();
    filterProperties("", "all");
});

document.getElementById("featured-grid").addEventListener("click", event => {
    if (!(event.target instanceof Element)) return;
    const trigger = event.target.closest("[data-property]");
    if (!trigger) return;
    const card = trigger.closest(".listing-card");
    document.getElementById("property-title").textContent = card.dataset.title;
    document.getElementById("property-price").textContent = card.dataset.price;
    document.getElementById("property-location").textContent = card.dataset.location;
    document.getElementById("property-status").textContent = card.dataset.status === "sale" ? "For sale" : "For rent";
    const image = document.getElementById("property-image");
    image.src = card.querySelector("img").src;
    image.alt = card.querySelector("img").alt;
    const facts = document.getElementById("property-facts");
    facts.replaceChildren();
    [["Square feet", "area"], ["Bedrooms", "beds"], ["Bathrooms", "baths"], ["Garages", "garages"]].forEach(([label, key]) => {
        const term = document.createElement("dt");
        const description = document.createElement("dd");
        term.textContent = label;
        description.textContent = card.dataset[key];
        facts.append(term, description);
    });
    document.getElementById("property-enquiry").dataset.contact = "Enquiry: " + card.dataset.title;
    showDialog(document.getElementById("property-dialog"));
});

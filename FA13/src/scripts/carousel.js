export function createCarousel(selector, cardSelector) {
    const root = document.querySelector(selector);
    const cards = [...root.querySelectorAll(cardSelector)];
    const buttons = [...root.querySelectorAll(".carousel-dot")];
    const status = root.querySelector("[data-carousel-status]");
    const desktop = window.matchMedia("(min-width: 1024px)");
    const tablet = window.matchMedia("(min-width: 640px)");
    let activeIndex = 0;

    function render() {
        const visible = Math.min(cards.length, desktop.matches ? 3 : tablet.matches ? 2 : 1);
        cards.forEach((card, index) => {
            const position = (index - activeIndex + cards.length) % cards.length;
            card.style.order = String(position);
            card.hidden = position >= visible;
        });
        buttons.forEach((button, index) => button.setAttribute("aria-current", String(index === activeIndex)));
        status.textContent = "Showing " + visible + " items, starting with item " + (activeIndex + 1) + " of " + cards.length + ".";
    }

    buttons.forEach((button, index) => {
        button.addEventListener("click", () => {
            activeIndex = index;
            render();
        });
        button.addEventListener("keydown", event => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            activeIndex = (activeIndex + (event.key === "ArrowRight" ? 1 : -1) + cards.length) % cards.length;
            render();
            buttons[activeIndex].focus();
        });
    });
    desktop.addEventListener("change", render);
    tablet.addEventListener("change", render);
    render();
}

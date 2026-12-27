export function showDialog(dialog) {
    if (!dialog) return;
    document.querySelectorAll("dialog[open]").forEach(openDialog => openDialog.close());
    dialog.showModal();
    document.body.classList.add("dialog-open");
}

export function openContact(title = "Make an enquiry") {
    document.getElementById("contact-dialog-title").textContent = title;
    showDialog(document.getElementById("contact-dialog"));
}

document.addEventListener("click", event => {
    if (!(event.target instanceof Element)) return;
    const contactButton = event.target.closest("[data-contact]");
    if (contactButton) {
        event.preventDefault();
        openContact(contactButton.dataset.contact || "Make an enquiry");
    }
    const closeButton = event.target.closest("[data-close-dialog]");
    if (closeButton) closeButton.closest("dialog").close();
});

document.querySelectorAll("dialog").forEach(dialog => {
    dialog.addEventListener("close", () => {
        if (!document.querySelector("dialog[open]")) document.body.classList.remove("dialog-open");
    });
    dialog.addEventListener("click", event => {
        if (event.target !== dialog) return;
        const bounds = dialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
});

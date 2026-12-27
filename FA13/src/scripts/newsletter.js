import { showDialog } from "./dialog";

const newsletter = document.getElementById("newsletter-form");
const newsletterEmail = document.getElementById("newsletter-email");
const newsletterMessage = document.getElementById("newsletter-message");

newsletter.addEventListener("submit", event => {
    event.preventDefault();
    if (!newsletterEmail.checkValidity()) {
        newsletterEmail.reportValidity();
        return;
    }
    newsletterMessage.textContent = "This is a preview; no email was sent. To subscribe, please email info@houzing.com.";
    newsletter.reset();
});

const information = {
    faq: {
        title: "Frequently asked questions",
        paragraphs: [
            "How do I arrange a viewing? Contact our team by phone or email and mention the property you would like to visit.",
            "Can I search for rental homes? Open Search homes or choose Rent a Home, then filter by location.",
            "Where can I find property details? Select a featured home to see its price, location, bedrooms and other features."
        ]
    },
    wishlist: {
        title: "Your property wish list",
        paragraphs: ["Browse the featured homes and note the addresses you like. Contact our team to discuss your favorites and arrange a viewing."]
    },
    login: {
        title: "Client enquiries",
        paragraphs: ["This preview does not include online accounts. For help with a property enquiry or a viewing, call +11 2 3456 7890 or email info@houzing.com."]
    },
    terms: {
        title: "Terms Of Use",
        paragraphs: ["This demonstration is provided for coursework. Listings, prices, agents and articles are sample content and do not form a property offer."]
    },
    privacy: {
        title: "Privacy Policy",
        paragraphs: ["The newsletter preview validates your email in the browser and does not send or store it. Phone and email links open the app you choose."]
    }
};

document.addEventListener("click", event => {
    if (!(event.target instanceof Element)) return;
    const trigger = event.target.closest("[data-info]");
    if (!trigger) return;
    const item = information[trigger.dataset.info];
    if (!item) return;
    document.getElementById("info-dialog-title").textContent = item.title;
    const body = document.getElementById("info-dialog-body");
    body.replaceChildren();
    item.paragraphs.forEach(text => {
        const paragraph = document.createElement("p");
        paragraph.textContent = text;
        body.appendChild(paragraph);
    });
    showDialog(document.getElementById("info-dialog"));
});

import "./styles.css";

interface Contact {
    id: number;
    name: string;
    phone: string;
}

let contacts: Contact[] = [];
let nextId = 1;
let editingId: number | null = null;

const form = document.getElementById("contact-form") as HTMLFormElement;
const nameInput = document.getElementById("contact-name") as HTMLInputElement;
const phoneInput = document.getElementById("contact-phone") as HTMLInputElement;
const saveButton = document.getElementById("save-contact")!;
const cancelButton = document.getElementById("cancel-edit")!;
const message = document.getElementById("form-message")!;

function resetForm(): void {
    form.reset();
    editingId = null;
    saveButton.textContent = "Add Contact";
    cancelButton.hidden = true;
}

function editContact(id: number): void {
    const contact = contacts.find(item => item.id === id);
    if (!contact) return;

    editingId = id;
    nameInput.value = contact.name;
    phoneInput.value = contact.phone;
    saveButton.textContent = "Save Changes";
    cancelButton.hidden = false;
    message.textContent = "";
    nameInput.focus();
}

function deleteContact(id: number): void {
    contacts = contacts.filter(contact => contact.id !== id);
    if (editingId === id) resetForm();
    message.textContent = "Contact deleted.";
    renderContacts();
}

function renderContacts(): void {
    const list = document.getElementById("contact-list")!;
    list.replaceChildren();
    document.getElementById("empty-message")!.hidden = contacts.length > 0;

    contacts.forEach(contact => {
        const item = document.createElement("li");
        const details = document.createElement("span");
        details.textContent = `ID: ${contact.id} | Name: ${contact.name} | Phone: ${contact.phone}`;

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => editContact(contact.id));

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "danger";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => deleteContact(contact.id));

        item.append(details, editButton, deleteButton);
        list.appendChild(item);
    });
}

form.addEventListener("submit", event => {
    event.preventDefault();
    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();

    if (!name || !phone) {
        message.textContent = "Please enter a name and phone number.";
        return;
    }

    if (editingId === null) {
        contacts.push({ id: nextId++, name, phone });
        message.textContent = "Contact added.";
    } else {
        const contact = contacts.find(item => item.id === editingId);
        if (contact) {
            contact.name = name;
            contact.phone = phone;
            message.textContent = "Contact updated.";
        }
    }

    resetForm();
    renderContacts();
});

cancelButton.addEventListener("click", () => {
    resetForm();
    message.textContent = "";
});
renderContacts();

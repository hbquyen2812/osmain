import "./styles.css";

interface Book {
    id: number;
    title: string;
    author: string;
}

let books: Book[] = [];
let nextId = 1;
let editingId: number | null = null;

const form = document.getElementById("book-form") as HTMLFormElement;
const titleInput = document.getElementById("book-title") as HTMLInputElement;
const authorInput = document.getElementById("book-author") as HTMLInputElement;
const searchInput = document.getElementById("search-book") as HTMLInputElement;
const saveButton = document.getElementById("save-book")!;
const cancelButton = document.getElementById("cancel-edit")!;
const message = document.getElementById("form-message")!;

function resetForm(): void {
    form.reset();
    editingId = null;
    saveButton.textContent = "Add Book";
    cancelButton.hidden = true;
}

function editBook(id: number): void {
    const book = books.find(item => item.id === id);
    if (!book) return;

    editingId = id;
    titleInput.value = book.title;
    authorInput.value = book.author;
    saveButton.textContent = "Save Changes";
    cancelButton.hidden = false;
    message.textContent = "";
    titleInput.focus();
}

function deleteBook(id: number): void {
    books = books.filter(book => book.id !== id);
    if (editingId === id) resetForm();
    message.textContent = "Book deleted.";
    renderBooks();
}

function renderBooks(): void {
    const query = searchInput.value.trim().toLowerCase();
    const visibleBooks = books.filter(book => book.title.toLowerCase().includes(query));
    const list = document.getElementById("book-list")!;
    list.replaceChildren();
    document.getElementById("empty-message")!.hidden = visibleBooks.length > 0;

    visibleBooks.forEach(book => {
        const item = document.createElement("li");
        const details = document.createElement("span");
        details.textContent = `ID: ${book.id} | Title: ${book.title} | Author: ${book.author}`;

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => editBook(book.id));

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "danger";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => deleteBook(book.id));

        item.append(details, editButton, deleteButton);
        list.appendChild(item);
    });
}

form.addEventListener("submit", event => {
    event.preventDefault();
    const title = titleInput.value.trim();
    const author = authorInput.value.trim();

    if (!title || !author) {
        message.textContent = "Please enter a title and author.";
        return;
    }

    if (editingId === null) {
        books.push({ id: nextId++, title, author });
        message.textContent = "Book added.";
    } else {
        const book = books.find(item => item.id === editingId);
        if (book) {
            book.title = title;
            book.author = author;
            message.textContent = "Book updated.";
        }
    }

    resetForm();
    renderBooks();
});

searchInput.addEventListener("input", renderBooks);
cancelButton.addEventListener("click", () => {
    resetForm();
    message.textContent = "";
});
renderBooks();

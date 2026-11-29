import "./styles.css";

interface ToDo {
    id: number;
    task: string;
    completed: boolean;
}

let todos: ToDo[] = [];
let nextId = 1;
const input = document.getElementById("new-todo") as HTMLInputElement;
const todoList = document.getElementById("todo-list")!;

function addTodo(task: string): void {
    todos.push({ id: nextId++, task, completed: false });
    renderTodos();
}

function deleteTodo(id: number): void {
    todos = todos.filter(todo => todo.id !== id);
    renderTodos();
}

function toggleTodoCompletion(id: number): void {
    const todo = todos.find(todo => todo.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        renderTodos();
    }
}

function renderTodos(): void {
    todoList.replaceChildren();
    document.getElementById("empty-message")!.hidden = todos.length > 0;

    todos.forEach(todo => {
        const item = document.createElement("li");
        item.classList.toggle("completed", todo.completed);

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;
        checkbox.setAttribute("aria-label", `Complete ${todo.task}`);
        checkbox.addEventListener("change", () => toggleTodoCompletion(todo.id));

        const text = document.createElement("span");
        text.className = "todo-text";
        text.textContent = todo.task;
        text.addEventListener("click", () => toggleTodoCompletion(todo.id));

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "danger";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => deleteTodo(todo.id));

        item.append(checkbox, text, deleteButton);
        todoList.appendChild(item);
    });
}

document.getElementById("add-todo-form")!.addEventListener("submit", event => {
    event.preventDefault();
    const task = input.value.trim();
    if (!task) {
        input.value = "";
        input.focus();
        return;
    }

    addTodo(task);
    input.value = "";
    input.focus();
});

renderTodos();

import "./styles.css";

type Project = { id: number; name: string; deadline: string; description?: string };
type Employee = { id: number; name: string; role: string };

type PendingTask = { status: "pending"; dueDate: string };
type CompletedTask = { status: "completed"; completionDate: string };
type TaskStatus = PendingTask | CompletedTask;
type Task = { id: number; description: string; projectId: number; employeeId: number } & TaskStatus;

type ReadonlyEntity<T> = { readonly [K in keyof T]: T[K] };
type ReadonlyProject = ReadonlyEntity<Project>;
type ReadonlyTask = ReadonlyEntity<Task>;
type ReadonlyEmployee = ReadonlyEntity<Employee>;

// Detect optional keys, including optional properties with a defined value type.
type OptionalPropertyNames<T> = {
    [K in keyof T]-?: {} extends Pick<T, K> ? K : never
}[keyof T];

type RequiredPropertyNames<T> = Exclude<keyof T, OptionalPropertyNames<T>>;
type RequiredProperties<T> = Pick<T, RequiredPropertyNames<T>>;
type OptionalProperties<T> = Pick<T, OptionalPropertyNames<T>>;

class DataManager<T> {
    private items: T[] = [];

    add(item: T): void {
        this.items.push(item);
    }

    getAll(): T[] {
        return [...this.items];
    }
}

function displayItems<T>(id: string, items: readonly T[], className: string, getText: (item: T) => string): void {
    const container = document.getElementById(id)!;
    container.replaceChildren();

    items.forEach(item => {
        const element = document.createElement("div");
        element.className = className;
        element.textContent = getText(item);
        container.appendChild(element);
    });
}

function readValue(id: string): string {
    return (document.getElementById(id) as HTMLInputElement | HTMLSelectElement).value.trim();
}

function setOptions<T extends { id: number }>(id: string, items: T[], getLabel: (item: T) => string): void {
    const select = document.getElementById(id) as HTMLSelectElement;
    const selectedValue = select.value;
    select.replaceChildren();
    items.forEach(item => select.add(new Option(getLabel(item), String(item.id))));
    if (items.some(item => String(item.id) === selectedValue)) {
        select.value = selectedValue;
    }
}

const projectManager = new DataManager<Project>();
const taskManager = new DataManager<Task>();
const employeeManager = new DataManager<Employee>();

projectManager.add({ id: 1, name: "Website", deadline: "2026-12-20", description: "Company website" });
projectManager.add({ id: 2, name: "Mobile App", deadline: "2027-01-15" });
employeeManager.add({ id: 1, name: "John", role: "Developer" });
employeeManager.add({ id: 2, name: "Jane", role: "Designer" });
taskManager.add({ id: 1, description: "Build homepage", projectId: 1, employeeId: 1, status: "pending", dueDate: "2026-12-10" });
taskManager.add({ id: 2, description: "Design app screens", projectId: 2, employeeId: 2, status: "completed", completionDate: "2026-11-28" });

function render(): void {
    const projects = projectManager.getAll();
    const employees = employeeManager.getAll();

    displayItems<ReadonlyProject>("projects", projects, "project", project =>
        `ID: ${project.id}, Project: ${project.name}, Deadline: ${project.deadline}${project.description ? ", Description: " + project.description : ""}`);

    displayItems<ReadonlyEmployee>("employees", employees, "employee", employee =>
        `ID: ${employee.id}, Employee: ${employee.name}, Role: ${employee.role}`);

    displayItems<ReadonlyTask>("tasks", taskManager.getAll(), "task", task => {
        const project = projects.find(project => project.id === task.projectId);
        const employee = employees.find(employee => employee.id === task.employeeId);
        const status = task.status === "pending"
            ? `Pending, Due date: ${task.dueDate}`
            : `Completed, Completion date: ${task.completionDate}`;

        return `Task #${task.id}, ${task.description}, Project: ${project?.name ?? "Unknown"}, Assigned to: ${employee?.name ?? "Unknown"}, ${status}`;
    });

    setOptions("task-project", projects, project => project.name);
    setOptions("task-employee", employees, employee => employee.name);
}

document.getElementById("project-form")!.addEventListener("submit", event => {
    event.preventDefault();
    const name = readValue("project-name");
    const deadline = readValue("project-deadline");
    if (!name || !deadline) return;

    const required: RequiredProperties<Project> = { id: projectManager.getAll().length + 1, name, deadline };
    const optional: OptionalProperties<Project> = { description: readValue("project-description") || undefined };
    projectManager.add({ ...required, ...optional });
    (event.currentTarget as HTMLFormElement).reset();
    render();
});

document.getElementById("employee-form")!.addEventListener("submit", event => {
    event.preventDefault();
    const name = readValue("employee-name");
    const role = readValue("employee-role");
    if (!name || !role) return;

    employeeManager.add({ id: employeeManager.getAll().length + 1, name, role });
    (event.currentTarget as HTMLFormElement).reset();
    render();
});

document.getElementById("task-form")!.addEventListener("submit", event => {
    event.preventDefault();
    const description = readValue("task-description");
    const projectId = Number(readValue("task-project"));
    const employeeId = Number(readValue("task-employee"));
    const status = readValue("task-status");
    const date = readValue("task-date");
    if (!description || !date) return;
    if (!projectManager.getAll().some(project => project.id === projectId)) return;
    if (!employeeManager.getAll().some(employee => employee.id === employeeId)) return;

    const details = { id: taskManager.getAll().length + 1, description, projectId, employeeId };
    if (status === "pending") {
        taskManager.add({ ...details, status, dueDate: date });
    } else if (status === "completed") {
        taskManager.add({ ...details, status, completionDate: date });
    } else {
        return;
    }

    (event.currentTarget as HTMLFormElement).reset();
    render();
});

render();

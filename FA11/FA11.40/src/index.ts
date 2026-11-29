import "./styles.css";

type SuccessResult = { status: "success"; studentId: number; data: string };
type ErrorResult = { status: "error"; studentId: number; message: string };
type Result = SuccessResult | ErrorResult;

type Student = { id: number; name: string; age: number; email?: string };
type Course = { id: number; title: string; credits: number };
type Enrollment = { studentId: number; courseId: number };
type StudentScore = Student & { scores: Record<string, number> };

type ReadonlyEntity<T> = { readonly [K in keyof T]: T[K] };
type ReadonlyStudent = ReadonlyEntity<StudentScore>;
type ReadonlyCourse = ReadonlyEntity<Course>;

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

const studentManager = new DataManager<StudentScore>();
const courseManager = new DataManager<Course>();
const enrollmentManager = new DataManager<Enrollment>();
const resultManager = new DataManager<Result>();

studentManager.add({ id: 1, name: "John", age: 16, scores: { math: 90, english: 85 } });
studentManager.add({ id: 2, name: "Jane", age: 17, scores: { math: 92, english: 45 } });
courseManager.add({ id: 1, title: "Mathematics", credits: 3 });
courseManager.add({ id: 2, title: "English", credits: 2 });
enrollmentManager.add({ studentId: 1, courseId: 1 });
enrollmentManager.add({ studentId: 2, courseId: 2 });
resultManager.add({ status: "success", studentId: 1, data: "John has passed Mathematics." });
resultManager.add({ status: "error", studentId: 2, message: "Jane needs to retake English." });

function getCourses(studentId: number): string[] {
    return enrollmentManager.getAll()
        .filter(enrollment => enrollment.studentId === studentId)
        .map(enrollment => courseManager.getAll().find(course => course.id === enrollment.courseId)?.title ?? "Unknown");
}

function render(): void {
    displayItems<ReadonlyCourse>("courses", courseManager.getAll(), "course",
        course => `${course.title}, Credits: ${course.credits}`);

    displayItems<ReadonlyStudent>("students", studentManager.getAll(), "student", student =>
        `Student: ${student.name}, Age: ${student.age}, Email: ${student.email ?? "Not provided"}, Math: ${student.scores.math}, English: ${student.scores.english}, Courses: ${getCourses(student.id).join(", ")}`);

    const resultsDiv = document.getElementById("results")!;
    resultsDiv.replaceChildren();
    resultManager.getAll().forEach(result => {
        const item = document.createElement("div");
        item.className = `result ${result.status}`;
        const student = studentManager.getAll().find(student => student.id === result.studentId);
        const message = result.status === "success" ? result.data : result.message;
        item.textContent = `${student?.name ?? "Unknown"} - ${result.status}: ${message}`;
        resultsDiv.appendChild(item);
    });

    setOptions("student-course", courseManager.getAll(), course => course.title);
    setOptions("result-student", studentManager.getAll(), student => student.name);
}

document.getElementById("course-form")!.addEventListener("submit", event => {
    event.preventDefault();
    const title = readValue("course-title");
    const credits = Number(readValue("course-credits"));
    if (!title || !Number.isInteger(credits) || credits < 1) return;

    courseManager.add({ id: courseManager.getAll().length + 1, title, credits });
    (event.currentTarget as HTMLFormElement).reset();
    render();
});

document.getElementById("student-form")!.addEventListener("submit", event => {
    event.preventDefault();
    const name = readValue("student-name");
    const age = Number(readValue("student-age"));
    const math = Number(readValue("score-math"));
    const english = Number(readValue("score-english"));
    const courseId = Number(readValue("student-course"));
    if (!name || !Number.isInteger(age) || age < 1) return;
    if (![math, english].every(score => Number.isFinite(score) && score >= 0 && score <= 100)) return;
    if (!courseManager.getAll().some(course => course.id === courseId)) return;

    const required: RequiredProperties<StudentScore> = {
        id: studentManager.getAll().length + 1, name, age, scores: { math, english }
    };
    const optional: OptionalProperties<StudentScore> = { email: readValue("student-email") || undefined };

    studentManager.add({ ...required, ...optional });
    enrollmentManager.add({ studentId: required.id, courseId });
    (event.currentTarget as HTMLFormElement).reset();
    render();
});

function addResult(status: Result["status"]): void {
    const form = document.getElementById("result-form") as HTMLFormElement;
    if (!form.reportValidity()) return;
    const studentId = Number(readValue("result-student"));
    const message = readValue("result-message");
    if (!message || !studentManager.getAll().some(student => student.id === studentId)) return;

    if (status === "success") {
        resultManager.add({ status, studentId, data: message });
    } else {
        resultManager.add({ status, studentId, message });
    }

    form.reset();
    render();
}

document.getElementById("result-form")!.addEventListener("submit", event => event.preventDefault());
document.getElementById("add-success")!.addEventListener("click", () => addResult("success"));
document.getElementById("add-error")!.addEventListener("click", () => addResult("error"));

render();

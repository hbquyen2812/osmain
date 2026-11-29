import "./styles.css";

interface Student {
    id: number;
    name: string;
    age: number;
}

interface Course {
    id: number;
    title: string;
    credits: number;
}

interface Enrollment {
    studentId: number;
    courseId: number;
}

class DataManager<T> {
    private items: T[] = [];

    add(item: T): void {
        this.items.push(item);
    }

    getAll(): T[] {
        return [...this.items];
    }
}

const studentManager = new DataManager<Student>();
const courseManager = new DataManager<Course>();
const enrollmentManager = new DataManager<Enrollment>();

studentManager.add({ id: 1, name: "John", age: 16 });
studentManager.add({ id: 2, name: "Jane", age: 17 });
courseManager.add({ id: 1, title: "Mathematics", credits: 3 });
courseManager.add({ id: 2, title: "English", credits: 2 });
enrollmentManager.add({ studentId: 1, courseId: 1 });
enrollmentManager.add({ studentId: 2, courseId: 2 });

function getCourses(studentId: number, enrollments: Enrollment[], courses: Course[]): string[] {
    return enrollments
        .filter(enrollment => enrollment.studentId === studentId)
        .map(enrollment => courses.find(course => course.id === enrollment.courseId)?.title ?? "Unknown");
}

function displayStudents(): void {
    const container = document.getElementById("students")!;
    container.replaceChildren();

    studentManager.getAll().forEach(student => {
        const item = document.createElement("div");
        item.className = "student";
        const courses = getCourses(student.id, enrollmentManager.getAll(), courseManager.getAll());
        item.textContent = `Student: ${student.name}, Age: ${student.age}, Courses: ${courses.join(", ")}`;
        container.appendChild(item);
    });
}

function displayCourses(): void {
    const container = document.getElementById("courses")!;
    const select = document.getElementById("student-course") as HTMLSelectElement;
    container.replaceChildren();
    select.replaceChildren();

    courseManager.getAll().forEach(course => {
        const item = document.createElement("div");
        item.className = "course";
        item.textContent = `${course.title}, Credits: ${course.credits}`;
        container.appendChild(item);
        select.add(new Option(course.title, String(course.id)));
    });
}

document.getElementById("course-form")!.addEventListener("submit", event => {
    event.preventDefault();
    const titleInput = document.getElementById("course-title") as HTMLInputElement;
    const creditsInput = document.getElementById("course-credits") as HTMLInputElement;
    const title = titleInput.value.trim();
    const credits = Number(creditsInput.value);
    if (!title || !Number.isInteger(credits) || credits < 1) return;

    courseManager.add({ id: courseManager.getAll().length + 1, title, credits });
    (event.currentTarget as HTMLFormElement).reset();
    displayCourses();
    displayStudents();
});

document.getElementById("student-form")!.addEventListener("submit", event => {
    event.preventDefault();
    const name = (document.getElementById("student-name") as HTMLInputElement).value.trim();
    const age = Number((document.getElementById("student-age") as HTMLInputElement).value);
    const courseId = Number((document.getElementById("student-course") as HTMLSelectElement).value);
    if (!name || !Number.isInteger(age) || age < 1) return;
    if (!courseManager.getAll().some(course => course.id === courseId)) return;

    const id = studentManager.getAll().length + 1;
    studentManager.add({ id, name, age });
    enrollmentManager.add({ studentId: id, courseId });
    (event.currentTarget as HTMLFormElement).reset();
    displayStudents();
});

displayCourses();
displayStudents();

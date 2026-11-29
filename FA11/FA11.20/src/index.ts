import "./styles.css";

interface Student {
    name: string;
    age: number;
    scores: {
        math: number;
        english: number;
        science: number;
    };
    email?: string;
}

type ReadonlyStudent = {
    readonly [K in keyof Student]: Student[K];
};

// Detect optional keys, including optional properties with a defined value type.
type OptionalPropertyNames<T> = {
    [K in keyof T]-?: {} extends Pick<T, K> ? K : never
}[keyof T];

type RequiredPropertyNames<T> = Exclude<keyof T, OptionalPropertyNames<T>>;
type RequiredProperties<T> = Pick<T, RequiredPropertyNames<T>>;
type OptionalProperties<T> = Pick<T, OptionalPropertyNames<T>>;

const students: Student[] = [
    { name: "John", age: 16, scores: { math: 90, english: 85, science: 88 } },
    { name: "Jane", age: 17, scores: { math: 92, english: 87, science: 91 } }
];

function displayStudents(items: readonly ReadonlyStudent[]): void {
    const container = document.getElementById("students")!;
    container.replaceChildren();

    items.forEach(student => {
        const item = document.createElement("div");
        item.className = "student";
        item.textContent = `Name: ${student.name}, Age: ${student.age}, Math: ${student.scores.math}, English: ${student.scores.english}, Science: ${student.scores.science}, Email: ${student.email ?? "Not provided"}`;
        container.appendChild(item);
    });
}

document.getElementById("add-student")!.addEventListener("click", () => {
    const required: RequiredProperties<Student> = {
        name: "Alice",
        age: 18,
        scores: { math: 95, english: 90, science: 93 }
    };
    const optional: OptionalProperties<Student> = { email: "alice@example.com" };

    students.push({ ...required, ...optional });
    displayStudents(students);
});

displayStudents(students);

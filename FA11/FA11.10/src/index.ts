import "./styles.css";

type SuccessResult = { status: "success"; data: string };
type ErrorResult = { status: "error"; message: string };
type Result = SuccessResult | ErrorResult;

type Student = { name: string; age: number };
type Score = { math: number; english: number };
type StudentScore = Student & Score;

function handleResult(result: Result): void {
    const item = document.createElement("div");
    item.className = `result ${result.status}`;

    if (result.status === "success") {
        item.textContent = `Success: ${result.data}`;
    } else {
        item.textContent = `Error: ${result.message}`;
    }

    document.getElementById("results")!.appendChild(item);
}

function displayStudentScore(student: StudentScore): void {
    const item = document.createElement("div");
    item.className = "student";
    item.textContent = `Student: ${student.name}, Age: ${student.age}, Math: ${student.math}, English: ${student.english}`;
    document.getElementById("results")!.appendChild(item);
}

const studentScore: StudentScore = { name: "John", age: 16, math: 90, english: 85 };

displayStudentScore(studentScore);
handleResult({ status: "success", data: "John has passed Mathematics." });
handleResult({ status: "error", message: "Jane needs to retake English." });

document.getElementById("add-success")!.addEventListener("click", () => {
    handleResult({ status: "success", data: "New success result added!" });
});

document.getElementById("add-error")!.addEventListener("click", () => {
    handleResult({ status: "error", message: "New error result added!" });
});

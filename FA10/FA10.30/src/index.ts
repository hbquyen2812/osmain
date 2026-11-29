import "./styles.css";

function add(a: number, b: number): number {
    return a + b;
}

type MathOperation = (a: number, b: number) => number;
const multiply: MathOperation = (a, b) => a * b;

function greet(name: string, greeting: string = "Hello"): string {
    return `${greeting}, ${name}!`;
}

function greetWithTitle(name: string, title?: string): string {
    return `Hello, ${title ? title + " " : ""}${name}!`;
}

function concatenate(separator: string, ...items: string[]): string {
    return items.join(separator);
}

interface Person {
    name: string;
    age: number;
    greet(): string;
}

const person: Person = {
    name: "Alice",
    age: 25,
    greet() {
        return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
    }
};

document.getElementById("app")!.innerHTML = `
    <section>
        <h2>Functions and Results</h2>
        <p>Add (5 + 3): ${add(5, 3)}</p>
        <p>Multiply (5 * 3): ${multiply(5, 3)}</p>
        <p>Default greeting: ${greet("Alice")}</p>
        <p>Custom greeting: ${greet("Alice", "Hi")}</p>
        <p>Without optional title: ${greetWithTitle("Alice")}</p>
        <p>With optional title: ${greetWithTitle("Alice", "Ms.")}</p>
        <p>Concatenate: ${concatenate("-", "a", "b", "c")}</p>
        <p>Person Greeting: ${person.greet()}</p>
    </section>
`;

import "./styles.css";

// Type annotation
const greeting: string = "Hello, TypeScript with Webpack!";
const isTypescriptAwesome: boolean = true;
const tuple: [string, number] = ["John", 30];

// Type inference
const year = 2024;
const numbers = [1, 2, 3, 4, 5];

enum Color {
    Red = "RED",
    Green = "GREEN",
    Blue = "BLUE"
}

const color: Color = Color.Green;

function add(a: number, b: number): number {
    return a + b;
}

const multiply = (a: number, b: number) => a * b;

const user: { profile?: { name: string } } = {};
const profileName = user.profile?.name;
const input: string | null = null;
const defaultValue = input ?? "Default Value";

console.log(greeting, year, isTypescriptAwesome, numbers, tuple, color);
console.log(add(5, 3), multiply(5, 3), profileName, defaultValue);

document.getElementById("app")!.innerHTML = `
    <section>
        <h2>Types and Results</h2>
        <p>Greeting: ${greeting}</p>
        <p>Year: ${year}</p>
        <p>Is TypeScript Awesome?: ${isTypescriptAwesome}</p>
        <p>Numbers: ${numbers.join(", ")}</p>
        <p>Tuple: ${tuple.join(", ")}</p>
        <p>Color: ${color}</p>
        <p>Sum: ${add(5, 3)}</p>
        <p>Product: ${multiply(5, 3)}</p>
        <p>Optional profile name: ${String(profileName)}</p>
        <p>Default Value: ${defaultValue}</p>
    </section>
`;

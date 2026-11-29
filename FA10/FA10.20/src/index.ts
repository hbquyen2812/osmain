import "./styles.css";

type Address = {
    street: string;
    city: string;
    country: string;
};

type Person = {
    name: string;
    age: number;
    address: Address;
    greet(): string;
};

const person: Person = {
    name: "Alice",
    age: 25,
    address: {
        street: "123 Main St",
        city: "New York",
        country: "USA"
    },
    greet() {
        return `Hello, my name is ${this.name} and I live at ${this.address.street}, ${this.address.city}, ${this.address.country}.`;
    }
};

interface Vehicle {
    make: string;
    model: string;
    year: number;
    getDetails(): string;
}

const car: Vehicle = {
    make: "Toyota",
    model: "Camry",
    year: 2021,
    getDetails() {
        return `This car is a ${this.year} ${this.make} ${this.model}.`;
    }
};

document.getElementById("app")!.innerHTML = `
    <section>
        <h2>Person Details</h2>
        <p>Name: ${person.name}</p>
        <p>Age: ${person.age}</p>
        <p>Address: ${person.address.street}, ${person.address.city}, ${person.address.country}</p>
        <p>Greeting: ${person.greet()}</p>
    </section>
    <section>
        <h2>Vehicle Details</h2>
        <p>Make: ${car.make}</p>
        <p>Model: ${car.model}</p>
        <p>Year: ${car.year}</p>
        <p>Details: ${car.getDetails()}</p>
    </section>
`;

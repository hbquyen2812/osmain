import "./styles.css";

type Product = { id: number; name: string; price: number; description?: string };
type Customer = { id: number; name: string; email: string };

type PendingOrder = { status: "pending"; estimatedDelivery: string };
type CompletedOrder = { status: "completed"; deliveryDate: string };
type OrderStatus = PendingOrder | CompletedOrder;
type Order = { id: number; productId: number; customerId: number; quantity: number } & OrderStatus;

type ReadonlyEntity<T> = { readonly [K in keyof T]: T[K] };
type ReadonlyProduct = ReadonlyEntity<Product>;
type ReadonlyCustomer = ReadonlyEntity<Customer>;
type ReadonlyOrder = ReadonlyEntity<Order>;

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

const productManager = new DataManager<Product>();
const customerManager = new DataManager<Customer>();
const orderManager = new DataManager<Order>();

productManager.add({ id: 1, name: "Keyboard", price: 40, description: "USB keyboard" });
productManager.add({ id: 2, name: "Mouse", price: 20 });
customerManager.add({ id: 1, name: "John", email: "john@example.com" });
customerManager.add({ id: 2, name: "Jane", email: "jane@example.com" });
orderManager.add({ id: 1, productId: 1, customerId: 1, quantity: 2, status: "pending", estimatedDelivery: "2026-12-05" });
orderManager.add({ id: 2, productId: 2, customerId: 2, quantity: 1, status: "completed", deliveryDate: "2026-11-28" });

function render(): void {
    const products = productManager.getAll();
    const customers = customerManager.getAll();

    displayItems<ReadonlyProduct>("products", products, "product", product =>
        `ID: ${product.id}, Product: ${product.name}, Price: $${product.price.toFixed(2)}${product.description ? ", Description: " + product.description : ""}`);

    displayItems<ReadonlyCustomer>("customers", customers, "customer", customer =>
        `ID: ${customer.id}, Customer: ${customer.name}, Email: ${customer.email}`);

    displayItems<ReadonlyOrder>("orders", orderManager.getAll(), "order", order => {
        const product = products.find(product => product.id === order.productId);
        const customer = customers.find(customer => customer.id === order.customerId);
        const delivery = order.status === "pending"
            ? `Pending, Estimated delivery: ${order.estimatedDelivery}`
            : `Completed, Delivery date: ${order.deliveryDate}`;
        const total = (product?.price ?? 0) * order.quantity;

        return `Order #${order.id}, Product: ${product?.name ?? "Unknown"}, Customer: ${customer?.name ?? "Unknown"}, Quantity: ${order.quantity}, Total: $${total.toFixed(2)}, ${delivery}`;
    });

    setOptions("order-product", products, product => product.name);
    setOptions("order-customer", customers, customer => customer.name);
}

document.getElementById("product-form")!.addEventListener("submit", event => {
    event.preventDefault();
    const name = readValue("product-name");
    const price = Number(readValue("product-price"));
    if (!name || !Number.isFinite(price) || price < 0) return;

    const required: RequiredProperties<Product> = { id: productManager.getAll().length + 1, name, price };
    const optional: OptionalProperties<Product> = { description: readValue("product-description") || undefined };
    productManager.add({ ...required, ...optional });
    (event.currentTarget as HTMLFormElement).reset();
    render();
});

document.getElementById("customer-form")!.addEventListener("submit", event => {
    event.preventDefault();
    const name = readValue("customer-name");
    const email = readValue("customer-email");
    if (!name || !email) return;

    customerManager.add({ id: customerManager.getAll().length + 1, name, email });
    (event.currentTarget as HTMLFormElement).reset();
    render();
});

document.getElementById("order-form")!.addEventListener("submit", event => {
    event.preventDefault();
    const productId = Number(readValue("order-product"));
    const customerId = Number(readValue("order-customer"));
    const quantity = Number(readValue("order-quantity"));
    const status = readValue("order-status");
    const date = readValue("order-date");
    if (!Number.isInteger(quantity) || quantity < 1 || !date) return;
    if (!productManager.getAll().some(product => product.id === productId)) return;
    if (!customerManager.getAll().some(customer => customer.id === customerId)) return;

    const details = { id: orderManager.getAll().length + 1, productId, customerId, quantity };
    if (status === "pending") {
        orderManager.add({ ...details, status, estimatedDelivery: date });
    } else if (status === "completed") {
        orderManager.add({ ...details, status, deliveryDate: date });
    } else {
        return;
    }

    (event.currentTarget as HTMLFormElement).reset();
    render();
});

render();

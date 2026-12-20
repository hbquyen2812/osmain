import axios from "axios";
import Modal from "bootstrap/js/dist/modal";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles.css";

interface Food {
    id: number;
    name: string;
    price: number | string;
}

interface OrderItem {
    id: number;
    foodId: number;
    foodName: string;
    foodImageUrl: string;
    price: number | string;
    quantity: number;
}

interface CustomerData {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    methodPayment: string;
}

interface Order extends CustomerData {
    id: number;
    orderCode: string;
    voucherId: number | null;
    createdAt: string;
    updatedAt: string;
    items?: OrderItem[];
}

/*** REGION 1 - Global variables */
const gBASE_URL = "https://food-ordering-api.onschoolbootcamp.edu.vn";
const api = axios.create({ baseURL: gBASE_URL, timeout: 15000 });
const orderForm = document.getElementById("order-form") as HTMLFormElement;
const orderModal = new Modal(document.getElementById("order-modal")!, { backdrop: "static" });
const detailModal = new Modal(document.getElementById("detail-modal")!);
const deleteModal = new Modal(document.getElementById("delete-modal")!, { backdrop: "static" });
let gOrders: Order[] = [];
let gFoods: Food[] = [];
let gOrderId: number | null = null;
let gDeleteId: number | null = null;
let gIsBusy = false;

/*** REGION 2 - Event binding */
document.getElementById("add-order")!.addEventListener("click", showOrderForm);
document.getElementById("reload-orders")!.addEventListener("click", getAllOrders);
orderForm.addEventListener("submit", onSaveOrder);
document.getElementById("confirm-delete")!.addEventListener("click", onConfirmDelete);
document.querySelectorAll<HTMLElement>(".modal").forEach(element => {
    element.addEventListener("hide.bs.modal", event => { if (gIsBusy) event.preventDefault(); });
});
document.getElementById("order-modal")!.addEventListener("shown.bs.modal", () => document.getElementById("first-name")!.focus());

/*** REGION 3 - Event handlers */
function showOrderForm(): void {
    if (gIsBusy || !gFoods.length) return;
    gOrderId = null;
    orderForm.reset();
    renderFoods();
    document.getElementById("food-fields")!.hidden = false;
    (document.getElementById("food-fields") as HTMLFieldSetElement).disabled = false;
    document.getElementById("edit-note")!.hidden = true;
    document.getElementById("order-modal-title")!.textContent = "Thêm đơn hàng";
    document.getElementById("form-message")!.textContent = "";
    orderModal.show();
}

async function onEditOrder(id: number): Promise<void> {
    if (gIsBusy) return;
    setBusy(true);
    try {
        const response = await api.get<Order>(`/orders/${id}`);
        const order = response.data;
        orderForm.reset();
        gOrderId = id;
        gOrders = gOrders.map(item => item.id === id ? order : item);
        setValue("first-name", order.firstName);
        setValue("last-name", order.lastName);
        setValue("email", order.email);
        setValue("phone", order.phone);
        setValue("address", order.address);
        setValue("payment-method", order.methodPayment);
        document.getElementById("food-fields")!.hidden = true;
        (document.getElementById("food-fields") as HTMLFieldSetElement).disabled = true;
        document.getElementById("edit-note")!.hidden = false;
        document.getElementById("order-modal-title")!.textContent = `Sửa đơn hàng ${order.orderCode}`;
        document.getElementById("form-message")!.textContent = "";
        orderModal.show();
    } catch {
        showMessage("Không tải được đơn hàng. Vui lòng thử lại.", true);
    } finally {
        setBusy(false);
    }
}

async function onSaveOrder(event: Event): Promise<void> {
    event.preventDefault();
    if (gIsBusy) return;
    const data: CustomerData = {
        firstName: readValue("first-name"), lastName: readValue("last-name"),
        email: readValue("email"), phone: readValue("phone"),
        address: readValue("address"), methodPayment: readValue("payment-method")
    };
    const items = gFoods.map(food => ({ foodId: food.id, quantity: Number(readValue(`food-${food.id}`)) })).filter(item => item.quantity !== 0);
    if (Object.values(data).some(value => !value)) {
        document.getElementById("form-message")!.textContent = "Vui lòng điền đầy đủ thông tin, không chỉ nhập khoảng trắng.";
        return;
    }
    if (gOrderId === null && (!items.length || items.some(item => !Number.isInteger(item.quantity) || item.quantity < 1))) {
        document.getElementById("form-message")!.textContent = "Chọn ít nhất một món với số lượng nguyên dương.";
        return;
    }
    setBusy(true);
    document.getElementById("form-message")!.textContent = "";
    try {
        if (gOrderId === null) {
            const response = await api.post<Order>("/orders/", { ...data, items });
            gOrders.unshift(response.data);
        } else {
            const response = await api.put<Order>(`/orders/${gOrderId}`, data);
            // PUT chỉ trả thông tin đơn hàng, không kèm items.
            gOrders = gOrders.map(order => order.id === gOrderId ? { ...order, ...response.data } : order);
        }
        renderOrders();
        setBusy(false);
        orderModal.hide();
        showMessage("Lưu đơn hàng thành công.");
    } catch {
        document.getElementById("form-message")!.textContent = "Lưu đơn hàng thất bại. Vui lòng kiểm tra kết nối và thử lại.";
    } finally {
        setBusy(false);
    }
}

async function onViewOrder(id: number): Promise<void> {
    if (gIsBusy) return;
    setBusy(true);
    try {
        const response = await api.get<Order>(`/orders/${id}`);
        const order = response.data;
        gOrders = gOrders.map(item => item.id === id ? order : item);
        renderOrders();
        renderDetails(order);
        detailModal.show();
    } catch {
        showMessage("Không tải được chi tiết đơn hàng. Vui lòng thử lại.", true);
    } finally {
        setBusy(false);
    }
}

function onDeleteOrder(order: Order): void {
    if (gIsBusy) return;
    gDeleteId = order.id;
    document.getElementById("delete-text")!.textContent = `Bạn có chắc muốn xóa đơn hàng ${order.orderCode}?`;
    document.getElementById("delete-message")!.textContent = "";
    deleteModal.show();
}

async function onConfirmDelete(): Promise<void> {
    if (gIsBusy || gDeleteId === null) return;
    setBusy(true);
    try {
        await api.delete(`/orders/${gDeleteId}`);
        gOrders = gOrders.filter(order => order.id !== gDeleteId);
        renderOrders();
        setBusy(false);
        deleteModal.hide();
        gDeleteId = null;
        showMessage("Xóa đơn hàng thành công.");
    } catch {
        document.getElementById("delete-message")!.textContent = "Xóa thất bại. Đơn hàng vẫn được giữ nguyên, bạn có thể thử lại.";
    } finally {
        setBusy(false);
    }
}

/*** REGION 4 - Common functions */
function readValue(id: string): string {
    return (document.getElementById(id) as HTMLInputElement | HTMLSelectElement).value.trim();
}

function setValue(id: string, value: string): void {
    (document.getElementById(id) as HTMLInputElement | HTMLSelectElement).value = value;
}

function setBusy(value: boolean): void {
    gIsBusy = value;
    document.querySelectorAll<HTMLButtonElement>("button").forEach(button => button.disabled = value);
    (document.getElementById("order-fields") as HTMLFieldSetElement).disabled = value;
    (document.getElementById("add-order") as HTMLButtonElement).disabled = value || !gFoods.length;
}

function showMessage(text: string, isError = false): void {
    const message = document.getElementById("message")!;
    message.textContent = text;
    message.className = isError ? "text-danger" : "text-success";
}

function formatMoney(value: number): string {
    return value.toLocaleString("vi-VN", { style: "currency", currency: "VND" });
}

function getTotal(items: OrderItem[]): number {
    return items.reduce((sum, item) => sum + Math.round(Number(item.price) * 100) * item.quantity, 0) / 100;
}

function formatDate(value: string): string {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleString("vi-VN");
}

function renderFoods(): void {
    const container = document.getElementById("food-list")!;
    container.replaceChildren();
    gFoods.forEach(food => {
        const row = document.createElement("div");
        const label = document.createElement("label");
        const input = document.createElement("input");
        row.className = "food-row";
        input.className = "form-control";
        input.id = `food-${food.id}`;
        input.type = "number";
        input.min = "0";
        input.step = "1";
        input.value = "0";
        input.required = true;
        label.htmlFor = input.id;
        label.textContent = `${food.name} - ${formatMoney(Number(food.price))}`;
        row.append(label, input);
        container.appendChild(row);
    });
}

function renderOrders(): void {
    const body = document.querySelector<HTMLTableSectionElement>("#order-table tbody")!;
    body.replaceChildren();
    gOrders.forEach((order, index) => {
        const row = body.insertRow();
        const quantity = order.items ? order.items.reduce((sum, item) => sum + item.quantity, 0) : "Chưa tải";
        const total = order.items ? formatMoney(getTotal(order.items)) : "Chưa tải";
        [index + 1, order.orderCode, `${order.firstName} ${order.lastName}`, order.methodPayment, quantity, total, formatDate(order.createdAt)].forEach(value => {
            row.insertCell().textContent = String(value);
        });
        const actions = row.insertCell();
        actions.className = "actions";
        const buttons: [string, string, () => void][] = [
            ["Chi tiết", "info", () => onViewOrder(order.id)],
            ["Sửa", "primary", () => onEditOrder(order.id)],
            ["Xóa", "danger", () => onDeleteOrder(order)]
        ];
        buttons.forEach(([label, color, handler]) => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = `btn btn-${color} btn-sm me-1`;
            button.textContent = label;
            button.addEventListener("click", handler);
            actions.appendChild(button);
        });
    });
    if (!gOrders.length) {
        const cell = body.insertRow().insertCell();
        cell.colSpan = 8;
        cell.className = "text-center";
        cell.textContent = "Chưa có đơn hàng.";
    }
}

function renderDetails(order: Order): void {
    const info = document.getElementById("order-info")!;
    info.replaceChildren();
    const fields: [string, string | number | null][] = [
        ["ID", order.id], ["Mã đơn", order.orderCode], ["Họ và tên đệm", order.firstName], ["Tên", order.lastName],
        ["Email", order.email], ["Điện thoại", order.phone], ["Địa chỉ", order.address],
        ["Thanh toán", order.methodPayment], ["Voucher ID", order.voucherId],
        ["Ngày đặt", formatDate(order.createdAt)], ["Cập nhật", formatDate(order.updatedAt)]
    ];
    fields.forEach(([label, value]) => {
        const term = document.createElement("dt");
        const description = document.createElement("dd");
        term.className = "col-sm-4";
        description.className = "col-sm-8";
        term.textContent = label;
        description.textContent = value === null ? "Không có" : String(value);
        info.append(term, description);
    });
    const body = document.getElementById("order-items") as HTMLTableSectionElement;
    body.replaceChildren();
    (order.items ?? []).forEach(item => {
        const row = body.insertRow();
        [item.foodId, item.foodName, formatMoney(Number(item.price)), item.quantity, formatMoney(getTotal([item]))].forEach(value => {
            row.insertCell().textContent = String(value);
        });
    });
    document.getElementById("order-total")!.textContent = order.items ? `Tổng tiền chưa giảm: ${formatMoney(getTotal(order.items))}` : "Chưa tải được danh sách món.";
}

async function getAllOrders(): Promise<void> {
    if (gIsBusy) return;
    setBusy(true);
    showMessage("Đang tải đơn hàng...");
    try {
        const response = await api.get<Order[]>("/orders/");
        // API danh sách không có items; lấy chi tiết để tính số lượng và tổng tiền.
        gOrders = await Promise.all(response.data.map(async order => {
            try {
                return (await api.get<Order>(`/orders/${order.id}`)).data;
            } catch {
                return { ...order, items: undefined };
            }
        }));
        renderOrders();
        const incomplete = gOrders.filter(order => !order.items).length;
        showMessage(incomplete ? `Có ${incomplete} đơn chưa tải được món. Nhấn Chi tiết hoặc Tải lại để thử lại.` : `Đã tải ${gOrders.length} đơn hàng.`, incomplete > 0);
    } catch {
        showMessage("Không tải được đơn hàng. Nhấn Tải lại để thử lại.", true);
    }
    try {
        gFoods = (await api.get<Food[]>("/foods/")).data;
        renderFoods();
        if (!gFoods.length) showMessage("Chưa có món ăn để tạo đơn mới.", true);
    } catch {
        gFoods = [];
        showMessage("Không tải được menu để thêm đơn mới. Nhấn Tải lại để thử lại.", true);
    } finally {
        setBusy(false);
    }
}

getAllOrders();

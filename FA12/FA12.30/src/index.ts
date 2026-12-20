import axios from "axios";
import Modal from "bootstrap/js/dist/modal";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles.css";

interface UserData {
    firstname: string;
    lastname: string;
    country: string;
    subject: string;
    customerType: "standard" | "premium" | "gold";
}

interface User extends UserData {
    id: number;
    registerStatus: "new" | "accepted" | "denied";
}

/*** REGION 1 - Global variables */
const gBASE_URL = "https://user-api.onschoolbootcamp.edu.vn/users/";
const api = axios.create({ baseURL: gBASE_URL, timeout: 15000 });
const userForm = document.getElementById("user-form") as HTMLFormElement;
const userModal = new Modal(document.getElementById("user-modal")!, { backdrop: "static" });
const deleteModal = new Modal(document.getElementById("delete-modal")!, { backdrop: "static" });
let gUsers: User[] = [];
let gUserId: number | null = null;
let gDeleteId: number | null = null;
let gIsBusy = false;

/*** REGION 2 - Event binding */
document.getElementById("add-user")!.addEventListener("click", showUserForm);
document.getElementById("reload-users")!.addEventListener("click", getAllUsers);
userForm.addEventListener("submit", onSaveUser);
document.getElementById("confirm-delete")!.addEventListener("click", onConfirmDelete);
document.querySelectorAll<HTMLElement>(".modal").forEach(element => {
    element.addEventListener("hide.bs.modal", event => { if (gIsBusy) event.preventDefault(); });
});
document.getElementById("user-modal")!.addEventListener("shown.bs.modal", () => document.getElementById("firstname")!.focus());

/*** REGION 3 - Event handlers */
function showUserForm(): void {
    if (gIsBusy) return;
    gUserId = null;
    userForm.reset();
    document.getElementById("user-modal-title")!.textContent = "Thêm user";
    document.getElementById("status-field")!.hidden = true;
    document.getElementById("form-message")!.textContent = "";
    userModal.show();
}

async function onEditUser(id: number): Promise<void> {
    if (gIsBusy) return;
    setBusy(true);
    try {
        const response = await api.get<User>(String(id));
        const user = response.data;
        gUserId = user.id;
        setValue("firstname", user.firstname);
        setValue("lastname", user.lastname);
        setValue("country", user.country);
        setValue("subject", user.subject);
        setValue("customer-type", user.customerType);
        setValue("register-status", user.registerStatus);
        document.getElementById("status-field")!.hidden = false;
        document.getElementById("user-modal-title")!.textContent = `Sửa user #${id}`;
        document.getElementById("form-message")!.textContent = "";
        userModal.show();
    } catch {
        showMessage("Không tải được thông tin user. Vui lòng thử lại.", true);
    } finally {
        setBusy(false);
    }
}

async function onSaveUser(event: Event): Promise<void> {
    event.preventDefault();
    if (gIsBusy) return;
    const data: UserData = {
        firstname: readValue("firstname"),
        lastname: readValue("lastname"),
        country: readValue("country"),
        subject: readValue("subject"),
        customerType: readValue("customer-type") as UserData["customerType"]
    };
    if (!data.firstname || !data.lastname || !data.country || !data.subject) {
        document.getElementById("form-message")!.textContent = "Vui lòng điền đầy đủ thông tin, không chỉ nhập khoảng trắng.";
        return;
    }
    setBusy(true);
    document.getElementById("form-message")!.textContent = "";
    try {
        if (gUserId === null) {
            // API tự đặt registerStatus = new và không nhận trường này khi POST.
            const response = await api.post<User>("", data);
            gUsers.unshift(response.data);
        } else {
            const response = await api.put<User>(String(gUserId), { ...data, registerStatus: readValue("register-status") });
            gUsers = gUsers.map(user => user.id === gUserId ? response.data : user);
        }
        renderUsers();
        setBusy(false);
        userModal.hide();
        showMessage("Lưu user thành công.");
    } catch {
        document.getElementById("form-message")!.textContent = "Lưu user thất bại. Vui lòng kiểm tra kết nối và thử lại.";
    } finally {
        setBusy(false);
    }
}

function onDeleteUser(user: User): void {
    if (gIsBusy) return;
    gDeleteId = user.id;
    document.getElementById("delete-text")!.textContent = `Bạn có chắc muốn xóa user #${user.id} - ${user.firstname} ${user.lastname}?`;
    document.getElementById("delete-message")!.textContent = "";
    deleteModal.show();
}

async function onConfirmDelete(): Promise<void> {
    if (gIsBusy || gDeleteId === null) return;
    setBusy(true);
    try {
        await api.delete(String(gDeleteId));
        gUsers = gUsers.filter(user => user.id !== gDeleteId);
        renderUsers();
        setBusy(false);
        deleteModal.hide();
        gDeleteId = null;
        showMessage("Xóa user thành công.");
    } catch {
        document.getElementById("delete-message")!.textContent = "Xóa thất bại. User vẫn được giữ nguyên, bạn có thể thử lại.";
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
    (document.getElementById("user-fields") as HTMLFieldSetElement).disabled = value;
}

function showMessage(text: string, isError = false): void {
    const message = document.getElementById("message")!;
    message.textContent = text;
    message.className = isError ? "text-danger" : "text-success";
}

function renderUsers(): void {
    const body = document.querySelector<HTMLTableSectionElement>("#user-table tbody")!;
    body.replaceChildren();
    gUsers.forEach(user => {
        const row = body.insertRow();
        [user.id, user.firstname, user.lastname, user.country, user.subject, user.customerType, user.registerStatus].forEach(value => {
            row.insertCell().textContent = String(value);
        });
        const actions = row.insertCell();
        actions.className = "actions";
        const editButton = document.createElement("button");
        const deleteButton = document.createElement("button");
        editButton.type = deleteButton.type = "button";
        editButton.className = "btn btn-primary btn-sm me-2";
        deleteButton.className = "btn btn-danger btn-sm";
        editButton.textContent = "Sửa";
        deleteButton.textContent = "Xóa";
        editButton.addEventListener("click", () => onEditUser(user.id));
        deleteButton.addEventListener("click", () => onDeleteUser(user));
        actions.append(editButton, deleteButton);
    });
    if (!gUsers.length) {
        const cell = body.insertRow().insertCell();
        cell.colSpan = 8;
        cell.className = "text-center";
        cell.textContent = "Chưa có user.";
    }
}

async function getAllUsers(): Promise<void> {
    if (gIsBusy) return;
    setBusy(true);
    showMessage("Đang tải danh sách users...");
    try {
        const response = await api.get<User[]>("");
        gUsers = response.data;
        renderUsers();
        showMessage(`Đã tải ${gUsers.length} users.`);
    } catch {
        showMessage("Không tải được danh sách users. Nhấn Tải lại để thử lại.", true);
    } finally {
        setBusy(false);
    }
}

getAllUsers();

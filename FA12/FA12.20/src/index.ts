import axios from "axios";
import "./styles.css";

interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

type PostData = Omit<Post, "id">;

const gBASE_URL = "https://jsonplaceholder.typicode.com/posts";
const api = axios.create({ baseURL: gBASE_URL, timeout: 15000 });
const form = document.getElementById("post-form") as HTMLFormElement;
const saveButton = document.getElementById("save-post") as HTMLButtonElement;
const cancelButton = document.getElementById("cancel-edit") as HTMLButtonElement;
const message = document.getElementById("message")!;
const localPostIds = new Set<number>();
let posts: Post[] = [];
let editingId: number | null = null;
let isBusy = false;
let hasLoaded = false;

function showMessage(text: string, isError = false): void {
    message.textContent = text;
    message.className = isError ? "error" : "success";
}

function readValue(id: string): string {
    return (document.getElementById(id) as HTMLInputElement).value.trim();
}

function setBusy(value: boolean): void {
    isBusy = value;
    document.querySelectorAll<HTMLButtonElement>("button").forEach(button => button.disabled = value);
    saveButton.disabled = value || !hasLoaded;
    form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea").forEach(input => input.disabled = value);
}

function resetForm(): void {
    editingId = null;
    form.reset();
    document.getElementById("form-title")!.textContent = "Create Post";
    saveButton.textContent = "Create Post";
    cancelButton.hidden = true;
}

function renderPosts(): void {
    const container = document.getElementById("posts")!;
    container.replaceChildren();
    posts.forEach(post => {
        const item = document.createElement("li");
        const content = document.createElement("span");
        const title = document.createElement("h2");
        const body = document.createElement("p");
        const updateButton = document.createElement("button");
        const deleteButton = document.createElement("button");
        title.textContent = `${post.id}. ${post.title}`;
        body.textContent = post.body;
        content.append(title, body);
        updateButton.type = deleteButton.type = "button";
        updateButton.textContent = "Update Post";
        deleteButton.textContent = "Delete Post";
        deleteButton.className = "danger";
        updateButton.addEventListener("click", () => {
            if (isBusy) return;
            editingId = post.id;
            (document.getElementById("user-id") as HTMLInputElement).value = String(post.userId);
            (document.getElementById("post-title") as HTMLInputElement).value = post.title;
            (document.getElementById("post-body") as HTMLTextAreaElement).value = post.body;
            document.getElementById("form-title")!.textContent = `Update Post #${post.id}`;
            saveButton.textContent = "Update Post";
            cancelButton.hidden = false;
            document.getElementById("post-title")!.focus();
        });
        deleteButton.addEventListener("click", () => deletePost(post.id));
        item.append(content, updateButton, deleteButton);
        container.appendChild(item);
    });
}

async function fetchPosts(): Promise<void> {
    if (isBusy) return;
    setBusy(true);
    showMessage("Đang tải bài viết...");
    try {
        const response = await api.get<Post[]>("");
        posts = response.data;
        hasLoaded = true;
        localPostIds.clear();
        resetForm();
        renderPosts();
        showMessage(posts.length ? `Đã tải ${posts.length} bài viết.` : "Chưa có bài viết.");
    } catch {
        showMessage("Không tải được bài viết. Vui lòng thử lại.", true);
    } finally {
        setBusy(false);
    }
}

async function createPost(data: PostData): Promise<void> {
    const response = await api.post<Post>("", data);
    // API luôn trả id 101 và không lưu dữ liệu, nên cần id riêng cho mỗi bài mới.
    const id = posts.reduce((max, post) => Math.max(max, post.id), 100) + 1;
    posts.unshift({ ...response.data, ...data, id });
    localPostIds.add(id);
}

async function updatePost(id: number, data: PostData): Promise<void> {
    // Bài vừa tạo chưa tồn tại trên server JSONPlaceholder.
    if (!localPostIds.has(id)) await api.put<Post>(`/${id}`, { ...data, id });
    posts = posts.map(post => post.id === id ? { ...post, ...data } : post);
}

async function deletePost(id: number): Promise<void> {
    if (isBusy || !window.confirm(`Xóa bài viết #${id}?`)) return;
    setBusy(true);
    try {
        if (!localPostIds.has(id)) await api.delete(`/${id}`);
        posts = posts.filter(post => post.id !== id);
        localPostIds.delete(id);
        if (editingId === id) resetForm();
        renderPosts();
        showMessage(`Đã xóa bài viết #${id} trong phiên hiện tại.`);
    } catch {
        showMessage("Xóa bài viết thất bại. Dữ liệu được giữ nguyên.", true);
    } finally {
        setBusy(false);
    }
}

form.addEventListener("submit", async event => {
    event.preventDefault();
    if (isBusy || !hasLoaded) return;
    const data: PostData = { userId: Number(readValue("user-id")), title: readValue("post-title"), body: readValue("post-body") };
    if (!Number.isInteger(data.userId) || data.userId < 1 || !data.title || !data.body) {
        showMessage("Nhập User ID nguyên dương, title và body hợp lệ.", true);
        return;
    }
    setBusy(true);
    try {
        if (editingId === null) await createPost(data);
        else await updatePost(editingId, data);
        resetForm();
        renderPosts();
        showMessage("Đã lưu bài viết trong phiên hiện tại.");
    } catch {
        showMessage("Lưu bài viết thất bại. Vui lòng thử lại.", true);
    } finally {
        setBusy(false);
    }
});

cancelButton.addEventListener("click", resetForm);
document.getElementById("reload-posts")!.addEventListener("click", fetchPosts);
fetchPosts();

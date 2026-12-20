import axios from "axios";
import "./styles.css";

interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

const gBASE_URL = "https://jsonplaceholder.typicode.com/posts";
const postsElement = document.getElementById("posts")!;
const message = document.getElementById("message")!;
const reloadButton = document.getElementById("reload-posts") as HTMLButtonElement;

async function fetchPosts(): Promise<void> {
    reloadButton.disabled = true;
    postsElement.setAttribute("aria-busy", "true");
    message.className = "";
    message.textContent = "Đang tải bài viết...";

    try {
        const response = await axios.get<Post[]>(gBASE_URL, { timeout: 15000 });
        postsElement.replaceChildren();
        response.data.forEach(post => {
            const item = document.createElement("li");
            const content = document.createElement("div");
            const title = document.createElement("h2");
            const body = document.createElement("p");
            title.textContent = `${post.id}. ${post.title}`;
            body.textContent = post.body;
            content.append(title, body);
            item.appendChild(content);
            postsElement.appendChild(item);
        });
        message.textContent = response.data.length ? `Đã tải ${response.data.length} bài viết.` : "Chưa có bài viết.";
    } catch {
        message.className = "error";
        message.textContent = "Không tải được bài viết. Vui lòng thử lại.";
    } finally {
        reloadButton.disabled = false;
        postsElement.setAttribute("aria-busy", "false");
    }
}

document.getElementById("reload-posts")!.addEventListener("click", fetchPosts);
fetchPosts();

export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

export interface Author {
  name: string;
  email: string;
}

const baseUrl = "https://jsonplaceholder.typicode.com";

async function request(path: string, options?: RequestInit) {
  const response = await fetch(baseUrl + path, options);
  if (!response.ok) throw new Error("Помилка HTTP: " + response.status);
  return response;
}

export async function getPosts(): Promise<Post[]> {
  return (await request("/posts?_limit=10")).json();
}

export async function createPost(title: string, body: string): Promise<Post> {
  const response = await request("/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, body, userId: 1 }),
  });
  return response.json();
}

export async function deletePost(id: number) {
  await request("/posts/" + id, { method: "DELETE" });
}

export async function getDetails(id: number, signal: AbortSignal, localPost?: Post) {
  const post: Post = localPost ?? await (await request("/posts/" + id, { signal })).json();
  const author: Author = await (await request("/users/" + post.userId, { signal })).json();
  return { post, author };
}

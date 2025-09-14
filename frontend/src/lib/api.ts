export const API_URL = import.meta.env.VITE_API_BASE_URL;

async function handleResponse(res: Response) {
  const contentType = res.headers.get("content-type");
  const data = contentType?.includes("application/json")
    ? await res.json()
    : await res.text();

  if (!res.ok) {
    throw new Error(
      `${res.status} ${res.statusText} — ${typeof data === "string" ? data : JSON.stringify(data)}`
    );
  }
  return data;
}

export async function apiGet(path: string) {
  const res = await fetch(`${API_URL.replace(/\/$/, "")}/${path.replace(/^\//, "")}`);
  return handleResponse(res);
}

export async function apiPost(path: string, data: object) {
  const res = await fetch(`${API_URL.replace(/\/$/, "")}/${path.replace(/^\//, "")}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

export async function apiPostForm(path: string, formData: FormData) {
  const res = await fetch(`${API_URL.replace(/\/$/, "")}/${path.replace(/^\//, "")}`, {
    method: "POST",
    body: formData,
  });
  return handleResponse(res);
}

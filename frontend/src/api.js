// The frontend only talks to the Express API. Its address comes from .env.
const API_URL = import.meta.env.VITE_API_URL?.replace(/\/$/, "");

async function request(path = "", options = {}) {
  if (!API_URL) throw new Error("VITE_API_URL is not set. Add it to frontend/.env and restart.");

  let response;
  try {
    response = await fetch(`${API_URL}/api/tasks${path}`, {
      ...options,
      headers: options.body ? { "Content-Type": "application/json" } : undefined,
    });
  } catch {
    throw new Error("Could not reach the server. Check that the backend is running, then try again.");
  }

  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.message || "Something went wrong. Please try again.");
  return data;
}

export const getTasks = () => request();
export const createTask = (task) =>
  request("", { method: "POST", body: JSON.stringify(task) });
export const updateTask = (id, changes) =>
  request(`/${id}`, { method: "PUT", body: JSON.stringify(changes) });
export const deleteTask = (id) => request(`/${id}`, { method: "DELETE" });

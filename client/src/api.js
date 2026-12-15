// CampusBuzz · supplied in Week 10. One place that talks to your API.
//
// Use it from any page:
//   import { api } from "../api.js";
//   const reply = await api("/api/posts?page=1&category=TECH");
//   const post = await api("/api/posts", { method: "POST", body: { title, category, tags, body } });
//
// If the server replies 400, 401, 403, 404 or 409, api() throws an Error whose
// .message is the server's own message, e.g. "Write at least 100 words".

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// ---- Week 10 only: "Viewing as" ----
// Until real login (Week 11), the app pretends to be a guest, Rahul (u1), Ananya (u2) or the
// Editor (u5) by sending the x-user-id header that your demoAuth middleware reads.
export const DEMO_USERS = [
  { id: "", label: "Guest" },
  { id: "u1", label: "Rahul" },
  { id: "u2", label: "Ananya" },
  { id: "u5", label: "Editor" }
];

export function getViewingAs() {
  const saved = localStorage.getItem("cb-viewing-as");
  return saved === null ? "u1" : saved;
}

export function setViewingAs(userId) {
  localStorage.setItem("cb-viewing-as", userId);
}

// ---- Week 11: real login ----
// AuthContext calls setToken() after login. When a token exists it is sent instead of x-user-id.
let token = null;

export function setToken(newToken) {
  token = newToken;
}

export async function api(path, options = {}) {
  const headers = { "Content-Type": "application/json" };

  if (token) {
    headers.Authorization = "Bearer " + token; // Week 11 onwards
  } else if (getViewingAs()) {
    headers["x-user-id"] = getViewingAs(); // Week 10 only. Delete in Week 11.
  }

  const response = await fetch(API_URL + path, {
    method: options.method || "GET",
    headers: headers,
    body: options.body ? JSON.stringify(options.body) : undefined
  });

  // 204 No Content (e.g. after DELETE) has no body
  const data = response.status === 204 ? null : await response.json();

  if (!response.ok) {
    throw new Error(data && data.message ? data.message : "Something went wrong");
  }
  return data;
}

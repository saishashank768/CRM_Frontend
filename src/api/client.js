const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {})
      },
      ...options
    });
  } catch (error) {
    throw new Error("Backend unreachable. Start the FastAPI server and try again.");
  }

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: "Request failed" }));
    throw new Error(error.detail || "Request failed");
  }

  return response.json();
}

export const api = {
  getHistory: () => request("/history"),
  getSummary: () => request("/summary"),
  createInteraction: (payload) =>
    request("/log", {
      method: "POST",
      body: JSON.stringify(payload)
    }),
  updateInteraction: (id, payload) =>
    request(`/edit/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload)
    }),
  sendChat: (message) =>
    request("/chat", {
      method: "POST",
      body: JSON.stringify({ message })
    })
};

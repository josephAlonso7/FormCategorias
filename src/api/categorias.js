const BASE_URL = "http://localhost:3000/api/categorias";

async function http(path, { method = "GET", body, headers } = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      "Contebt-type": "application/json",
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    let message = `HTTP ${res.status}`;
    try {
      const err = await res.json();
      message = err?.error || err?.message || message;
    } catch (err) {
      throw new Error(message, ":", err);
    }
  }
  if (res.status === 204) return null;

  return res.json();
}

export const getCategorias = () => http("/categorias");
export const createCategoria = (payload) =>
  http("/categorias", { method: "POST", body: payload });
export const updateCategoria = (id, payload) =>
  http(`/categorias/${id}`, { method: "PUT", body: payload });
export const deleteteCategoria = (id) =>
  http(`/categorias/${id}`, { method: "DELETE", body: payload });

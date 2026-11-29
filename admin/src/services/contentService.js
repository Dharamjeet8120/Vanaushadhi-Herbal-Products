import api from "./api";

// Website content (FAQ / CERTIFICATION)
// item: { id, type, title, body, groupName, sortOrder, active }

export async function fetchContent(type) {
  const response = await api.get("/content/admin/all", { params: { type } });
  return Array.isArray(response.data) ? response.data : [];
}

export async function createContent(item) {
  const response = await api.post("/content", item);
  return response.data;
}

export async function updateContent(id, item) {
  const response = await api.put(`/content/${id}`, item);
  return response.data;
}

export function deleteContent(id) {
  return api.delete(`/content/${id}`);
}

export async function reorderContent(ids) {
  const response = await api.put("/content/reorder", { ids });
  return response.data;
}

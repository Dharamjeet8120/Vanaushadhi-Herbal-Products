import api from "./api";

// Website + admin dono yahi categories use karte hain.
// Response item: { id, name, slug, description, sortOrder, active, productCount, activeProductCount }

export async function fetchCategories() {
  const response = await api.get("/categories/admin/all");
  return Array.isArray(response.data) ? response.data : [];
}

export async function createCategory(category) {
  const response = await api.post("/categories", category);
  return response.data;
}

export async function updateCategory(id, category) {
  const response = await api.put(`/categories/${id}`, category);
  return response.data;
}

/** moveTo: products ko is category mein shift karke delete */
export function deleteCategory(id, moveTo) {
  return api.delete(`/categories/${id}`, { params: moveTo ? { moveTo } : undefined });
}

export async function reorderCategories(ids) {
  const response = await api.put("/categories/reorder", { ids });
  return response.data;
}

import { useEffect, useMemo, useState } from "react";

import { IMAGE_RULES, PRODUCT_CATEGORIES } from "../../config/constants";
import useFetchList from "../../hooks/useFetchList";
import {
  createProduct,
  deleteProduct,
  fetchProducts,
  updateProduct,
  uploadProductImage,
} from "../../services/productService";
import { getApiError } from "../../utils/apiError";
import { getImageUrl } from "../../utils/imageUrl";
import Pagination from "../../components/common/Pagination";
import usePagination from "../../hooks/usePagination";
import ProductForm from "./ProductForm";
import ProductList from "./ProductList";
import "../../styles/products.css";
import "../../styles/list-tools.css";

// Text fields sent to / received from the backend (all optional except name).
const TEXT_FIELDS = [
  "name",
  "category",
  "botanicalName",
  "shortDescription",
  "description", // "About Product"
  "keyBenefits",
  "applications",
  "plantPartUsed",
  "form",
  "appearance",
  "packaging",
  "storageInstructions",
  "metaTitle",
  "metaDescription",
  "slug",
];

const PRODUCT_PAGE_SIZES = [6, 12, 24, 48];

const EMPTY_FILTERS = { search: "", category: "", status: "" };

const EMPTY_PRODUCT = {
  ...Object.fromEntries(TEXT_FIELDS.map((field) => [field, ""])),
  active: true,
};

function getProductsLoadError(err) {
  return getApiError(
    err,
    "Products load nahi hue. Backend API check karein."
  );
}

export default function ProductManagement() {
  const {
    data: products,
    loading: productsLoading,
    error: loadError,
    reload: loadProducts,
  } = useFetchList(fetchProducts, getProductsLoadError);

  const [form, setForm] = useState(EMPTY_PRODUCT);
  const [image, setImage] = useState(null);
  const [editingImageName, setEditingImageName] = useState("");
  const [removeImage, setRemoveImage] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [filters, setFilters] = useState(EMPTY_FILTERS);

  const isEditing = editingId !== null;

  // Category dropdown: known categories + any other category already used.
  const filterCategories = useMemo(() => {
    const used = products.map((p) => p.category).filter(Boolean);
    return [...new Set([...PRODUCT_CATEGORIES, ...used])];
  }, [products]);

  const filteredProducts = useMemo(() => {
    const term = filters.search.trim().toLowerCase();

    return products.filter((product) => {
      if (filters.category && product.category !== filters.category) return false;
      if (filters.status === "active" && product.active === false) return false;
      if (filters.status === "inactive" && product.active !== false) return false;
      if (!term) return true;

      return [product.name, product.botanicalName, product.shortDescription, product.slug]
        .filter(Boolean)
        .some((text) => text.toLowerCase().includes(term));
    });
  }, [products, filters]);

  const paging = usePagination(filteredProducts, 6);

  function handleFilterChange(event) {
    const { name, value } = event.target;
    setFilters((previous) => ({ ...previous, [name]: value }));
    paging.resetPage();
  }

  function clearFilters() {
    setFilters(EMPTY_FILTERS);
    paging.resetPage();
  }

  const filtersActive = Boolean(
    filters.search || filters.category || filters.status
  );
  const visibleError = error || loadError;

  // Selected image ka preview (purana URL apne aap release ho jata hai)
  const imagePreview = useMemo(
    () => (image ? URL.createObjectURL(image) : ""),
    [image]
  );

  useEffect(() => {
    return () => {
      if (imagePreview) URL.revokeObjectURL(imagePreview);
    };
  }, [imagePreview]);

  const displayedPreview =
    imagePreview ||
    (!removeImage && editingImageName ? getImageUrl(editingImageName) : "");

  // ---------- Form helpers ----------
  function resetForm() {
    setEditingId(null);
    setForm(EMPTY_PRODUCT);
    setImage(null);
    setEditingImageName("");
    setRemoveImage(false);
  }

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleImageChange(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!IMAGE_RULES.allowedTypes.includes(file.type)) {
      setError("Sirf JPG, PNG aur WEBP image upload karein.");
      event.target.value = "";
      return;
    }

    if (file.size > IMAGE_RULES.maxSizeBytes) {
      setError("Image ka size 5 MB se kam hona chahiye.");
      event.target.value = "";
      return;
    }

    setError("");
    setImage(file);
    setRemoveImage(false);
  }

  // Backend ko JSON chahiye; image pehle alag endpoint se upload hoti hai.
  async function buildPayload() {
    let imageUrl = removeImage ? "" : editingImageName;

    if (image) {
      const uploaded = await uploadProductImage(image);
      imageUrl = uploaded.imageUrl;
    }

    const payload = {
      ...Object.fromEntries(
        TEXT_FIELDS.map((field) => [field, form[field].trim()])
      ),
      imageUrl: imageUrl || null,
      active: form.active,
    };

    // Khaali optional fields null jaayein
    for (const field of TEXT_FIELDS) {
      if (field !== "name" && payload[field] === "") payload[field] = null;
    }

    return payload;
  }

  // ---------- Actions ----------
  async function handleSubmit(event) {
    event.preventDefault();

    setMessage("");
    setError("");

    setLoading(true);

    try {
      const payload = await buildPayload();

      if (isEditing) {
        await updateProduct(editingId, payload);
        setMessage("Product successfully update ho gaya.");
      } else {
        await createProduct(payload);
        setMessage("Product successfully add ho gaya.");
      }

      resetForm();
      loadProducts();
    } catch (err) {
      console.error("Product save error:", err);
      setError(
        getApiError(err, "Product save nahi hua. Backend API check karein.")
      );
    } finally {
      setLoading(false);
    }
  }

  function handleEdit(product) {
    setEditingId(product.id);
    setForm({
      ...Object.fromEntries(
        TEXT_FIELDS.map((field) => [field, product[field] ?? ""])
      ),
      active: product.active !== false,
    });
    setImage(null);
    setEditingImageName(product.imageUrl || "");
    setRemoveImage(false);
    setMessage("");
    setError("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleCancelEdit() {
    resetForm();
    setMessage("");
    setError("");
  }

  async function handleDelete(id) {
    if (!window.confirm("Kya aap is product ko delete karna chahte hain?")) {
      return;
    }

    setMessage("");
    setError("");

    try {
      await deleteProduct(id);
      setMessage("Product successfully delete ho gaya.");
      loadProducts();
    } catch (err) {
      console.error("Product delete error:", err);
      setError(
        getApiError(err, "Product delete nahi hua. Backend API check karein.")
      );
    }
  }

  return (
    <section className="product-management">
      <h2>{isEditing ? "Edit Product" : "Add New Product"}</h2>

      {message && (
        <p className="success-message" role="status">
          {message}
        </p>
      )}

      {visibleError && (
        <p className="error-message" role="alert">
          {visibleError}
        </p>
      )}

      <ProductForm
        form={form}
        isEditing={isEditing}
        loading={loading}
        hasNewImage={Boolean(image)}
        editingImageName={editingImageName}
        removeImage={removeImage}
        previewUrl={displayedPreview}
        onChange={handleChange}
        onImageChange={handleImageChange}
        onRemoveImageChange={setRemoveImage}
        onSubmit={handleSubmit}
        onCancel={handleCancelEdit}
      />

      <hr />

      <h2>Product List</h2>

      <div className="list-filters" role="search">
        <label className="filter-search">
          Search
          <input
            type="search"
            name="search"
            value={filters.search}
            onChange={handleFilterChange}
            placeholder="Name, botanical name ya slug"
          />
        </label>

        <label>
          Category
          <select
            name="category"
            value={filters.category}
            onChange={handleFilterChange}
          >
            <option value="">All categories</option>
            {filterCategories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label>
          Status
          <select
            name="status"
            value={filters.status}
            onChange={handleFilterChange}
          >
            <option value="">All</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </label>

        {filtersActive && (
          <button type="button" onClick={clearFilters}>
            Clear filters
          </button>
        )}
      </div>

      {!productsLoading && products.length === 0 && !visibleError && (
        <p>Abhi koi product nahi hai.</p>
      )}

      {products.length > 0 && (
        <p className="list-count">
          {filteredProducts.length} of {products.length} products
        </p>
      )}

      {products.length > 0 && filteredProducts.length === 0 && (
        <p className="list-empty">Filter se koi product match nahi hua.</p>
      )}

      <ProductList
        products={paging.pageItems}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <Pagination
        page={paging.page}
        totalPages={paging.totalPages}
        total={paging.total}
        startIndex={paging.startIndex}
        pageSize={paging.pageSize}
        pageSizeOptions={PRODUCT_PAGE_SIZES}
        onPageChange={paging.setPage}
        onPageSizeChange={paging.setPageSize}
      />
    </section>
  );
}

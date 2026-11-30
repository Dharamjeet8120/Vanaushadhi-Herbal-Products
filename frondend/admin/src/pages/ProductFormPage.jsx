import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";

import EmptyState from "../components/common/EmptyState";
import { ArrowLeftIcon, BoxIcon, CopyIcon, ListIcon } from "../components/common/Icons";
import { useToast } from "../components/feedback/context";
import { IMAGE_RULES, ROUTES, productEditPath } from "../config/constants";
import useCategories from "../hooks/useCategories";
import ProductForm from "../features/products/ProductForm";
import {
  PRODUCT_TEXT_FIELDS,
  createProduct,
  duplicateProduct,
  fetchProductById,
  toProductPayload,
  updateProduct,
  uploadProductImage,
} from "../services/productService";
import { getApiError } from "../utils/apiError";
import { getImageUrl } from "../utils/imageUrl";
import "../styles/products.css";

const EMPTY_PRODUCT = {
  ...Object.fromEntries(PRODUCT_TEXT_FIELDS.map((field) => [field, ""])),
  active: true,
  showInHerbGuide: false,
};

function toForm(product) {
  return {
    ...Object.fromEntries(PRODUCT_TEXT_FIELDS.map((field) => [field, product[field] ?? ""])),
    active: product.active !== false,
    showInHerbGuide: Boolean(product.showInHerbGuide),
  };
}

export default function ProductFormPage() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const { hash } = useLocation();
  const toast = useToast();

  const [form, setForm] = useState(EMPTY_PRODUCT);
  const [image, setImage] = useState(null);
  const [existingImage, setExistingImage] = useState("");
  const [removeImage, setRemoveImage] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [dirty, setDirty] = useState(false);
  const [loadState, setLoadState] = useState(isEditing ? "loading" : "ready");
  const [gallery, setGallery] = useState([]);
  const [galleryUploading, setGalleryUploading] = useState(false);
  const { categories } = useCategories();
  const categoryNames = categories.map((c) => c.name);

  // Edit mode: product load karein
  useEffect(() => {
    if (!isEditing) return undefined;
    let ignore = false;

    fetchProductById(id)
      .then((product) => {
        if (ignore) return;
        if (!product) {
          setLoadState("missing");
          return;
        }
        setForm(toForm(product));
        setExistingImage(product.imageUrl || "");
        setGallery(Array.isArray(product.gallery) ? product.gallery : []);
        setLoadState("ready");
      })
      .catch((err) => {
        if (ignore) return;
        setError(getApiError(err, "Product load nahi hua. Backend check karein."));
        setLoadState("error");
      });

    return () => {
      ignore = true;
    };
  }, [id, isEditing]);

  // Herb Guide page se "#herb-guide" link aaye to us section tak scroll
  useEffect(() => {
    if (loadState !== "ready" || !hash) return undefined;
    const t = setTimeout(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
    return () => clearTimeout(t);
  }, [loadState, hash]);

  // Bina save kiye page band karne par warning
  useEffect(() => {
    if (!dirty) return undefined;
    const handler = (event) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty]);

  // Selected image ka preview (purana URL apne aap release ho jata hai)
  const imagePreview = useMemo(() => (image ? URL.createObjectURL(image) : ""), [image]);
  useEffect(() => {
    return () => {
      if (imagePreview) URL.revokeObjectURL(imagePreview);
    };
  }, [imagePreview]);

  const previewUrl = imagePreview || (!removeImage && existingImage ? getImageUrl(existingImage) : "");

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setDirty(true);
    setForm((previous) => ({ ...previous, [name]: type === "checkbox" ? checked : value }));
  }

  function handleImageFile(file) {
    if (!IMAGE_RULES.allowedTypes.includes(file.type)) {
      toast.error("Sirf JPG, PNG, WEBP ya GIF image upload karein.");
      return;
    }
    if (file.size > IMAGE_RULES.maxSizeBytes) {
      toast.error("Image ka size 5 MB se kam hona chahiye.");
      return;
    }
    setDirty(true);
    setImage(file);
    setRemoveImage(false);
  }

  // ---------- Gallery ----------
  function validFile(file) {
    if (!IMAGE_RULES.allowedTypes.includes(file.type)) {
      toast.error(`${file.name}: sirf JPG, PNG, WEBP ya GIF.`);
      return false;
    }
    if (file.size > IMAGE_RULES.maxSizeBytes) {
      toast.error(`${file.name}: 5 MB se chhoti image chahiye.`);
      return false;
    }
    return true;
  }

  // Gallery photos turant upload hoti hain; URL form ke saath save hota hai.
  async function handleGalleryAdd(files) {
    const ok = files.filter(validFile);
    if (!ok.length) return;
    setGalleryUploading(true);
    const uploaded = [];
    for (const file of ok) {
      try {
        const result = await uploadProductImage(file);
        uploaded.push(result.imageUrl);
      } catch (err) {
        toast.error(getApiError(err, `${file.name} upload nahi hui.`));
      }
    }
    setGalleryUploading(false);
    if (uploaded.length) {
      setDirty(true);
      setGallery((g) => [...g, ...uploaded].slice(0, 12));
      toast.success(`${uploaded.length} photo${uploaded.length > 1 ? "s" : ""} gallery mein add hui.`);
    }
  }

  function handleGalleryRemove(index) {
    setDirty(true);
    setGallery((g) => g.filter((_, i) => i !== index));
  }

  function handleGalleryMove(index, delta) {
    setDirty(true);
    setGallery((g) => {
      const next = [...g];
      const target = index + delta;
      if (target < 0 || target >= next.length) return g;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  // Gallery photo ko main image banana — purani main image gallery mein chali jaati hai
  function handleGalleryMakeMain(index) {
    setDirty(true);
    const chosen = gallery[index];
    const oldMain = !removeImage && existingImage ? existingImage : "";
    setGallery((g) => {
      const next = g.filter((_, i) => i !== index);
      if (oldMain) next.splice(index, 0, oldMain);
      return next;
    });
    setExistingImage(chosen);
    setRemoveImage(false);
  }

  async function handleDuplicate() {
    if (dirty && !window.confirm("Unsaved changes copy mein nahi jaayenge. Continue?")) return;
    try {
      const copy = await duplicateProduct(id);
      toast.success("Copy ban gayi (Inactive). Ab yahan edit karein.");
      setDirty(false);
      navigate(productEditPath(copy.id));
    } catch (err) {
      toast.error(getApiError(err, "Copy nahi bani."));
    }
  }

  function resetForAnother() {
    setForm({ ...EMPTY_PRODUCT, category: form.category });
    setGallery([]);
    setImage(null);
    setExistingImage("");
    setRemoveImage(false);
    setDirty(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    document.getElementById("product-name")?.focus();
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const intent = event.nativeEvent.submitter?.dataset.intent || "save";

    if (!form.name.trim()) {
      setError("Product name zaroori hai.");
      document.getElementById("product-name")?.focus();
      return;
    }
    if (!form.category) {
      setError("Category select karein.");
      document.getElementById("product-category")?.focus();
      return;
    }

    setError("");
    setSaving(true);

    try {
      // Backend ko JSON chahiye; image pehle alag endpoint se upload hoti hai.
      let imageUrl = removeImage ? "" : existingImage;
      if (image) {
        const uploaded = await uploadProductImage(image);
        imageUrl = uploaded.imageUrl;
      }

      const payload = toProductPayload({ ...form, imageUrl, gallery });

      if (isEditing) {
        await updateProduct(id, payload);
        toast.success(`"${payload.name}" update ho gaya.`);
        setDirty(false);
        navigate(ROUTES.products);
      } else {
        await createProduct(payload);
        toast.success(`"${payload.name}" add ho gaya.`);
        if (intent === "another") {
          resetForAnother();
        } else {
          setDirty(false);
          navigate(ROUTES.products);
        }
      }
    } catch (err) {
      console.error("Product save error:", err);
      setError(getApiError(err, "Product save nahi hua. Backend API check karein."));
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setSaving(false);
    }
  }

  function handleCancel() {
    if (dirty && !window.confirm("Unsaved changes hain. Kya aap bina save kiye jaana chahte hain?")) {
      return;
    }
    navigate(ROUTES.products);
  }

  return (
    <div className="product-form-page">
      <header className="page-header">
        <div>
          <Link to={ROUTES.products} className="back-link">
            <ArrowLeftIcon width={15} height={15} /> Product List
          </Link>
          <h1>{isEditing ? "Edit Product" : "Add Product"}</h1>
          <p className="page-subtitle">
            {isEditing
              ? "Details update karein — save karte hi website par badal jaayega."
              : "Naya product banayein. * wale fields zaroori hain, baaki baad mein bhi bhar sakte hain."}
          </p>
        </div>
        <div className="page-actions">
          {isEditing && loadState === "ready" && (
            <button type="button" className="btn btn--ghost" onClick={handleDuplicate}>
              <CopyIcon width={16} height={16} /> Duplicate
            </button>
          )}
          <Link to={ROUTES.products} className="btn btn--ghost">
            <ListIcon width={16} height={16} /> All products
          </Link>
        </div>
      </header>

      {error && (
        <div className="alert" role="alert">
          <p>{error}</p>
        </div>
      )}

      {loadState === "loading" && (
        <div className="card" style={{ padding: 24 }}>
          <span className="skeleton" style={{ width: "40%", marginBottom: 16 }} />
          <span className="skeleton" style={{ width: "90%", marginBottom: 12 }} />
          <span className="skeleton" style={{ width: "75%" }} />
        </div>
      )}

      {loadState === "missing" && (
        <div className="card">
          <EmptyState
            Icon={BoxIcon}
            title="Product nahi mila"
            text="Ho sakta hai yeh product delete ho chuka ho."
            action={
              <Link to={ROUTES.products} className="btn btn--primary">
                Back to Product List
              </Link>
            }
          />
        </div>
      )}

      {loadState === "ready" && (
        <ProductForm
          form={form}
          isEditing={isEditing}
          saving={saving}
          previewUrl={previewUrl}
          hasNewImage={Boolean(image)}
          hasExistingImage={Boolean(existingImage)}
          removeImage={removeImage}
          onChange={handleChange}
          onImageFile={handleImageFile}
          onClearNewImage={() => setImage(null)}
          onRemoveImageChange={(value) => {
            setDirty(true);
            setRemoveImage(value);
          }}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          categoryNames={categoryNames}
          gallery={gallery}
          galleryUploading={galleryUploading}
          onGalleryAdd={handleGalleryAdd}
          onGalleryRemove={handleGalleryRemove}
          onGalleryMove={handleGalleryMove}
          onGalleryMakeMain={handleGalleryMakeMain}
        />
      )}
    </div>
  );
}

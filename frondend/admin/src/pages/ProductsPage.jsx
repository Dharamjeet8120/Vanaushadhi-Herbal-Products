import ProductManagement from "../features/products/ProductManagement";

export default function ProductsPage() {
  return (
    <div>
      <header className="page-header">
        <p className="eyebrow">VANAUSHADHI ADMIN</p>
        <h1>Manage Products</h1>
        <p className="page-subtitle">Products add, edit aur delete karein.</p>
      </header>

      <ProductManagement />
    </div>
  );
}

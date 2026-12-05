import { Navigate, Route, Routes, useParams } from "react-router-dom";

import AdminLayout from "./components/layout/AdminLayout";
import ProtectedRoute from "./components/common/ProtectedRoute";
import { ROUTES } from "./config/constants";
import DashboardPage from "./pages/DashboardPage";
import CategoriesPage from "./pages/CategoriesPage";
import ContentManagerPage from "./pages/ContentManagerPage";
import HerbGuideAdminPage from "./pages/HerbGuideAdminPage";
import { AwardIcon, HelpIcon, ImageIcon } from "./components/common/Icons";
import SettingsPage from "./pages/SettingsPage";
import EnquiriesPage from "./pages/EnquiriesPage";
import LoginPage from "./pages/LoginPage";
import ProductFormPage from "./pages/ProductFormPage";
import ProductListPage from "./pages/ProductListPage";

// FAQs aur Certifications ek hi page component se
const FAQ_CONFIG = {
  type: "FAQ",
  eyebrow: "Website",
  title: "FAQs",
  subtitle: "Website ke FAQ page, Home, OEM aur Contact page par dikhne wale sawaal-jawab.",
  singular: "FAQ",
  titleLabel: "Question",
  bodyLabel: "Answer",
  groupLabel: "Group / section",
  emptyText: "Pehla sawaal add karein — jaise 'Is there a minimum order quantity?'",
  placeholders: { group: "Ordering", title: "Can I get a sample before ordering?", body: "Answer…" },
  Icon: HelpIcon,
};

const CERT_CONFIG = {
  type: "CERTIFICATION",
  eyebrow: "Website",
  title: "Certifications",
  subtitle: "Aapke registrations / certificates — Home, About aur Quality page par dikhte hain. Sirf wahi add karein jo aapke paas sach mein hain.",
  singular: "Certification",
  titleLabel: "Name",
  bodyLabel: "Short description",
  emptyText: "Jaise IEC, FSSAI, APEDA, GMP, ISO — jo registration aapke paas hai.",
  placeholders: { title: "IEC", body: "Importer-Exporter Code registered with DGFT" },
  Icon: AwardIcon,
};

const OEM_CONFIG = {
  type: "OEM",
  eyebrow: "Website",
  title: "OEM Gallery",
  subtitle: "OEM / private label ki photos aur details — website ke OEM page par dikhti hain.",
  singular: "OEM item",
  titleLabel: "Title",
  bodyLabel: "Description",
  groupLabel: "Category (optional)",
  withImage: true,
  emptyText: "Pehli photo add karein — jaise aapke private label packing, pouch ya jar ki photo.",
  placeholders: { group: "Private label", title: "Private label henna pouch — 100 g", body: "Product, pack size, packing material aur kis market ke liye…" },
  Icon: ImageIcon,
};

// Edit page id badalne par (jaise Duplicate ke baad) form poora naye sire se load ho
function ProductEditRoute() {
  const { id } = useParams();
  return <ProductFormPage key={`edit-${id}`} />;
}

export default function App() {
  return (
    <Routes>
      <Route path={ROUTES.login} element={<LoginPage />} />

      {/* Login ke baad wale saare pages */}
      <Route
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path={ROUTES.dashboard} element={<DashboardPage />} />

        {/* Products → Add Product / Product List / Categories */}
        <Route path={ROUTES.products} element={<ProductListPage />} />
        <Route path={ROUTES.productAdd} element={<ProductFormPage key="add" />} />
        <Route path={ROUTES.categories} element={<CategoriesPage />} />
        <Route path={ROUTES.productEdit} element={<ProductEditRoute />} />

        <Route path={ROUTES.enquiries} element={<EnquiriesPage />} />

        {/* Website → Herb Guide / FAQs / Certifications */}
        <Route path={ROUTES.webHerbGuide} element={<HerbGuideAdminPage />} />
        <Route path={ROUTES.webFaqs} element={<ContentManagerPage key="faq" config={FAQ_CONFIG} />} />
        <Route path={ROUTES.webCertifications} element={<ContentManagerPage key="cert" config={CERT_CONFIG} />} />
        <Route path={ROUTES.webOem} element={<ContentManagerPage key="oem" config={OEM_CONFIG} />} />
        <Route path={ROUTES.webSettings} element={<SettingsPage />} />
      </Route>

      <Route path="*" element={<Navigate to={ROUTES.dashboard} replace />} />
    </Routes>
  );
}

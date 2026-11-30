import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import About from "./pages/About";
import OEM from "./pages/OEM";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Quality from "./pages/Quality";
import Industries from "./pages/Industries";
import HerbGuide from "./pages/HerbGuide";
import Faq from "./pages/Faq";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:slug" element={<ProductDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/oem" element={<OEM />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/quality" element={<Quality />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/herb-guide" element={<HerbGuide />} />
        <Route path="/faq" element={<Faq />} />
        {/* old URLs */}
        <Route path="/our-products" element={<Navigate to="/products" replace />} />
        <Route path="/about-us" element={<Navigate to="/about" replace />} />
        <Route path="/contact-us" element={<Navigate to="/contact" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

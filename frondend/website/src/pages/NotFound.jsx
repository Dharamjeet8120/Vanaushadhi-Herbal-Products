import { Link } from "react-router-dom";
import { PageHead } from "../components/Shared";
import { usePageTitle } from "../hooks/usePageTitle";

export default function NotFound() {
  usePageTitle("Page not found");
  return (
    <>
      <PageHead title="Page not found" text="The page you're looking for doesn't exist or has moved." />
      <section>
        <div className="wrap cta">
          <Link className="btn" to="/">Back to Home</Link>
          <Link className="btn out" to="/products">Our products</Link>
        </div>
      </section>
    </>
  );
}

import { useNavigate } from "react-router-dom";
import { Home, AlertCircle } from "lucide-react";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="not-found-page">
      <AlertCircle size={64} color="#2563eb" />
      <h1 className="not-found-code">404</h1>
      <h2 className="not-found-title">Page Not Found</h2>
      <p className="not-found-text">
        Sorry, the page you are looking for does not exist or may have been
        moved.
      </p>

      <button
        type="button"
        className="btn-primary"
        onClick={() => navigate("/")}
      >
        <Home size={18} />
        Back to Home
      </button>
    </div>
  );
}

export default NotFound;

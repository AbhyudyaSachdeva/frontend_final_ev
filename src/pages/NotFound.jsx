import { useNavigate } from "react-router-dom";

function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="not-found">
      <div className="not-found__code">404</div>
      <h1>Page Not Found</h1>
      <p style={{ color: "var(--color-text-muted)" }}>
        The page you are looking for does not exist or has been moved.
      </p>
      <button className="btn-primary" onClick={() => navigate("/")}>
        ← Back to Home
      </button>
    </div>
  );
}

export default NotFound;

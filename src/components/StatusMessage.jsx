function StatusMessage({ type = "loading", message, onRetry }) {
  if (type === "loading") {
    return (
      <div className="loader" role="status" aria-label="Loading">
        <div className="loader__spinner" />
      </div>
    );
  }

  return (
    <div className="container">
      <div className="error-message" role="alert">
        <div aria-hidden="true">{type === "error" ? "⚠️" : "📭"}</div>
        <h3>{type === "error" ? "Something went wrong" : "Nothing found"}</h3>
        <p>{message}</p>
        {onRetry && (
          <button className="btn-primary" onClick={onRetry}>
            Try Again
          </button>
        )}
      </div>
    </div>
  );
}

export default StatusMessage;

import React from "react";
import "./ErrorPage.css";

const ErrorPage = ({ error, onRetry, isConnectionError = false }) => {
  const handleRetry = () => {
    if (onRetry) {
      onRetry();
    } else {
      window.location.reload();
    }
  };

  return (
    <div className="error-page">
      <div className="error-container">
        <div className="error-icon">
          {isConnectionError ? "🔌" : "⚠️"}
        </div>
        <h2 className="error-title">
          {isConnectionError ? "Connection Error" : "Something went wrong"}
        </h2>
        <p className="error-message">
          {isConnectionError 
            ? "Unable to connect to the server. Please check your internet connection and try again."
            : error?.message || "An unexpected error occurred. Please try again."}
        </p>
        <div className="error-actions">
          <button className="retry-button" onClick={handleRetry}>
            Try Again
          </button>
          {!isConnectionError && (
            <button 
              className="reload-button" 
              onClick={() => window.location.reload()}
            >
              Reload Page
            </button>
          )}
        </div>
        {error && (
          <details className="error-details">
            <summary>Technical Details</summary>
            <pre className="error-stack">
              {error.stack || error.toString()}
            </pre>
          </details>
        )}
      </div>
    </div>
  );
};

export default ErrorPage;

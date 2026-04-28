import React, { useState, useCallback } from 'react';

interface ErrorMessageProps {
  error: Error | string;
  onRetry?: () => void;
  title?: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({
  error,
  onRetry,
  title = '加载失败',
}) => {
  const [isRetrying, setIsRetrying] = useState(false);
  const errorMessage = error instanceof Error ? error.message : String(error);

  const handleRetry = useCallback(async () => {
    if (!onRetry || isRetrying) return;
    
    setIsRetrying(true);
    try {
      await onRetry();
    } finally {
      setIsRetrying(false);
    }
  }, [onRetry, isRetrying]);

  return (
    <div className="error-container">
      <div className="error-content">
        <div className="error-icon">⚠️</div>
        <h3 className="error-title">{title}</h3>
        <p className="error-message">{errorMessage}</p>
        {onRetry && (
          <button
            className={`error-retry-btn ${isRetrying ? 'btn-loading' : ''}`}
            onClick={handleRetry}
            aria-label="重试"
            disabled={isRetrying}
          >
            {!isRetrying && '🔄 重新加载'}
          </button>
        )}
      </div>
    </div>
  );
};

export default React.memo(ErrorMessage);
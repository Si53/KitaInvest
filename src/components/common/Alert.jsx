import { Icon } from './Icon.jsx';
import React from 'react';

export function Alert({ type = 'warning', message, onClose }) {
  if (!message) return null;

  return (
    <div className={`alert-box alert-${type}`} role="alert">
      <span className="alert-icon">
        <Icon name={type === 'warning' || type === 'error' ? type : 'info'} />
      </span>
      <div className="alert-content">{message}</div>
      {onClose && (
        <button type="button" className="alert-close-btn" onClick={onClose} aria-label="Tutup">
          <Icon name="close" />
        </button>
      )}
    </div>
  );
}

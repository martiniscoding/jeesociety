import React from 'react';

export default function Modal({ open, onClose, children, title }) {
  if (!open) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 1000, padding: '16px',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'var(--color-surface)',
          borderRadius: '10px',
          padding: '32px',
          width: '100%',
          maxWidth: '480px',
          animation: 'fadeIn 0.25s ease',
          position: 'relative',
        }}
      >
        {title && (
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', marginBottom: '20px', color: 'var(--color-text)' }}>
            {title}
          </h2>
        )}
        <button
          onClick={onClose}
          style={{
            position: 'absolute', top: '16px', right: '16px',
            background: 'none', border: 'none', fontSize: '20px',
            cursor: 'pointer', color: 'var(--color-text-muted)',
          }}
        >×</button>
        {children}
      </div>
    </div>
  );
}

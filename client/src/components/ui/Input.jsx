import React from 'react';

export default function Input({ label, type = 'text', value, onChange, placeholder, required, error, style, accept, as }) {
  const inputStyle = {
    width: '100%',
    padding: '11px 14px',
    border: `1px solid ${error ? 'var(--color-error)' : 'var(--color-border)'}`,
    borderRadius: '4px',
    fontFamily: 'var(--font-body)',
    fontSize: '14px',
    color: 'var(--color-text)',
    background: '#fff',
    outline: 'none',
    transition: 'border-color 0.2s',
    ...style,
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      {label && (
        <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text)', fontFamily: 'var(--font-body)' }}>
          {label}{required && <span style={{ color: 'var(--color-primary)' }}> *</span>}
        </label>
      )}
      {as === 'textarea' ? (
        <textarea
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          style={{ ...inputStyle, minHeight: '120px', resize: 'vertical' }}
          onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
          onBlur={(e) => e.target.style.borderColor = error ? 'var(--color-error)' : 'var(--color-border)'}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          accept={accept}
          style={inputStyle}
          onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
          onBlur={(e) => e.target.style.borderColor = error ? 'var(--color-error)' : 'var(--color-border)'}
        />
      )}
      {error && <span style={{ fontSize: '12px', color: 'var(--color-error)' }}>{error}</span>}
    </div>
  );
}

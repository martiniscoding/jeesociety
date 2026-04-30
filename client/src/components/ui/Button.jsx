import React from 'react';

export default function Button({ children, variant = 'primary', size = 'md', disabled, loading, onClick, type = 'button', style, className = '' }) {
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    border: 'none',
    borderRadius: '4px',
    fontFamily: 'var(--font-body)',
    fontWeight: 600,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    fontSize: size === 'sm' ? '12px' : size === 'lg' ? '15px' : '13px',
    padding: size === 'sm' ? '8px 16px' : size === 'lg' ? '16px 36px' : '12px 24px',
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.6 : 1,
    transition: 'background 0.2s, transform 0.15s, box-shadow 0.2s',
  };

  const variants = {
    primary: {
      background: 'var(--color-primary)',
      color: '#fff',
    },
    secondary: {
      background: 'transparent',
      color: 'var(--color-primary)',
      border: '2px solid var(--color-primary)',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--color-text)',
      border: '1px solid var(--color-border)',
    },
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      style={{ ...base, ...variants[variant], ...style }}
      className={className}
      onMouseEnter={(e) => {
        if (!disabled && !loading) {
          if (variant === 'primary') e.currentTarget.style.background = 'var(--color-primary-dark)';
          e.currentTarget.style.transform = 'scale(1.02)';
        }
      }}
      onMouseLeave={(e) => {
        if (!disabled && !loading) {
          if (variant === 'primary') e.currentTarget.style.background = 'var(--color-primary)';
          e.currentTarget.style.transform = 'scale(1)';
        }
      }}
    >
      {loading && <Spinner size={14} color={variant === 'primary' ? '#fff' : 'var(--color-primary)'} />}
      {children}
    </button>
  );
}

function Spinner({ size = 14, color = '#fff' }) {
  return (
    <span style={{
      display: 'inline-block',
      width: size,
      height: size,
      border: `2px solid ${color}40`,
      borderTop: `2px solid ${color}`,
      borderRadius: '50%',
      animation: 'spin 0.7s linear infinite',
    }} />
  );
}

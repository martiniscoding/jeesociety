import React from 'react';

export default function OptionCard({ icon, label, selected, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        padding: '18px 24px',
        border: `2px solid ${selected ? 'var(--color-primary)' : 'var(--color-border)'}`,
        borderRadius: '8px',
        background: selected ? '#FFF0F2' : '#fff',
        cursor: 'pointer',
        transition: 'all 0.2s',
        width: '100%',
      }}
      onMouseEnter={(e) => { if (!selected) e.currentTarget.style.borderColor = '#E8A0A8'; }}
      onMouseLeave={(e) => { if (!selected) e.currentTarget.style.borderColor = 'var(--color-border)'; }}
    >
      {icon && <span style={{ fontSize: '28px' }}>{icon}</span>}
      <span style={{ fontSize: '16px', fontWeight: 500, fontFamily: 'var(--font-body)', color: selected ? 'var(--color-primary)' : 'var(--color-text)', flex: 1 }}>
        {label}
      </span>
      {selected && (
        <span style={{ color: 'var(--color-primary)', fontSize: '20px', fontWeight: 700 }}>✓</span>
      )}
    </div>
  );
}

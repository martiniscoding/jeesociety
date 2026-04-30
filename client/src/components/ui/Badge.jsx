import React from 'react';

const variants = {
  subject: { background: 'var(--color-primary)', color: '#fff' },
  mode: { background: 'var(--color-gold)', color: '#1A1A1A' },
  type: { background: '#1A1A1A', color: '#fff' },
  success: { background: '#D4EDDA', color: '#1A7A4A' },
  open: { background: '#FFF3CD', color: '#856404' },
  resolved: { background: '#D4EDDA', color: '#1A7A4A' },
  paid: { background: '#D4EDDA', color: '#1A7A4A' },
  pending: { background: '#FFF3CD', color: '#856404' },
};

export default function Badge({ children, variant = 'subject' }) {
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      padding: '3px 10px',
      borderRadius: '999px',
      fontSize: '11px',
      fontWeight: 600,
      letterSpacing: '0.04em',
      textTransform: 'uppercase',
      fontFamily: 'var(--font-body)',
      ...(variants[variant] || variants.subject),
    }}>
      {children}
    </span>
  );
}

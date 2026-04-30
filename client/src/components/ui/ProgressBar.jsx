import React from 'react';

export default function ProgressBar({ current, total }) {
  const pct = (current / total) * 100;
  return (
    <div style={{ width: '100%', height: '4px', background: '#E8E0D8', position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', left: 0, top: 0, height: '100%',
        width: `${pct}%`,
        background: 'var(--color-primary)',
        transition: 'width 0.4s ease',
        borderRadius: '0 2px 2px 0',
      }} />
    </div>
  );
}

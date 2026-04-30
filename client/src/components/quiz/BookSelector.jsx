import React, { useState } from 'react';

const BOOKS = {
  Physics: ['HC Verma', 'DC Pandey', 'Irodov', 'NCERT Physics'],
  Chemistry: ['NCERT Chemistry', 'OP Tandon', 'VK Jaiswal', 'MS Chouhan'],
  Mathematics: ['RD Sharma', 'Cengage Maths', 'SK Goyal', 'Arihant Maths'],
};

export default function BookSelector({ selected, onChange }) {
  const [open, setOpen] = useState({ Physics: true, Chemistry: false, Mathematics: false });

  const toggle = (book) => {
    const updated = selected.includes(book)
      ? selected.filter((b) => b !== book)
      : [...selected, book];
    onChange(updated);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {Object.entries(BOOKS).map(([subject, books]) => (
        <div key={subject} style={{ border: '1px solid var(--color-border)', borderRadius: '8px', overflow: 'hidden' }}>
          <button
            type="button"
            onClick={() => setOpen((p) => ({ ...p, [subject]: !p[subject] }))}
            style={{
              width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '14px 18px', background: '#FAF7F2', border: 'none', cursor: 'pointer',
              fontFamily: 'var(--font-body)', fontSize: '15px', fontWeight: 600, color: 'var(--color-text)',
            }}
          >
            <span>{subject}</span>
            <span style={{ transition: 'transform 0.2s', transform: open[subject] ? 'rotate(90deg)' : 'rotate(0deg)' }}>▶</span>
          </button>
          {open[subject] && (
            <div style={{ padding: '12px 18px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              {books.map((book) => (
                <label key={book} style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '14px', color: 'var(--color-text)' }}>
                  <input
                    type="checkbox"
                    checked={selected.includes(book)}
                    onChange={() => toggle(book)}
                    style={{ accentColor: 'var(--color-primary)', width: '16px', height: '16px' }}
                  />
                  {book}
                </label>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

import React, { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Badge from '../components/ui/Badge';

const RESOURCES = [
  // ── Physics ──────────────────────────────────────────────────────────────────
  {
    id: 1, subject: 'physics', type: 'book',
    title: 'NCERT Physics Part 1 & 2 (Class 11)',
    desc: 'The official NCERT textbook — mandatory for JEE. Best starting point for all topics.',
    source: 'ncert.nic.in',
    href: 'https://ncert.nic.in/textbook.php?keph1=0-8',
  },
  {
    id: 2, subject: 'physics', type: 'book',
    title: 'NCERT Physics Part 1 & 2 (Class 12)',
    desc: 'Covers Electrostatics, Current, Magnetism, Optics, and Modern Physics — all JEE favourites.',
    source: 'ncert.nic.in',
    href: 'https://ncert.nic.in/textbook.php?leph1=0-8',
  },
  {
    id: 3, subject: 'physics', type: 'video',
    title: 'Physics Wallah — JEE Physics Playlist',
    desc: 'Complete JEE Physics lectures by Alakh Pandey. Free, Hindi-medium, concept-first approach.',
    source: 'YouTube / PW',
    href: 'https://www.youtube.com/@PhysicsWallah',
  },
  {
    id: 4, subject: 'physics', type: 'notes',
    title: 'Short Notes — Mechanics & Thermodynamics',
    desc: 'Concise revision notes covering Laws of Motion, Work-Energy, Rotational Motion, and Thermodynamics.',
    source: 'JEE Society',
    href: '#',
  },
  {
    id: 5, subject: 'physics', type: 'formula',
    title: 'Physics Formula Sheet — All Chapters',
    desc: 'One-page formula sheets for every JEE Physics chapter. Great for last-minute revision.',
    source: 'JEE Society',
    href: '#',
  },
  {
    id: 6, subject: 'physics', type: 'paper',
    title: 'JEE Advanced Physics PYQs (2015–2024)',
    desc: 'Previous year JEE Advanced Physics questions sorted chapter-wise with detailed solutions.',
    source: 'JEEAdv Official',
    href: 'https://jeeadv.ac.in/pastqppr.html',
  },

  // ── Chemistry ────────────────────────────────────────────────────────────────
  {
    id: 7, subject: 'chemistry', type: 'book',
    title: 'NCERT Chemistry Part 1 & 2 (Class 11)',
    desc: 'Foundation for Organic and Physical Chemistry. Inorganic from NCERT is directly asked in JEE.',
    source: 'ncert.nic.in',
    href: 'https://ncert.nic.in/textbook.php?kech1=0-14',
  },
  {
    id: 8, subject: 'chemistry', type: 'book',
    title: 'NCERT Chemistry Part 1 & 2 (Class 12)',
    desc: 'Covers Electrochemistry, Chemical Kinetics, Coordination Compounds, and all Organic reactions.',
    source: 'ncert.nic.in',
    href: 'https://ncert.nic.in/textbook.php?lech1=0-16',
  },
  {
    id: 9, subject: 'chemistry', type: 'video',
    title: 'Paaras Thakur — Organic Chemistry JEE',
    desc: 'Clear, structured Organic Chemistry lectures covering all named reactions and mechanisms.',
    source: 'YouTube / PW',
    href: 'https://www.youtube.com/@PaarasThakurOfficial',
  },
  {
    id: 10, subject: 'chemistry', type: 'notes',
    title: 'Organic Chemistry Reaction Map',
    desc: 'Visual flowchart of all JEE Organic reactions — conversions, named reactions, and mechanisms.',
    source: 'JEE Society',
    href: '#',
  },
  {
    id: 11, subject: 'chemistry', type: 'formula',
    title: 'Physical Chemistry Formula Sheet',
    desc: 'All key formulae for Thermodynamics, Electrochemistry, Kinetics, and Equilibrium.',
    source: 'JEE Society',
    href: '#',
  },
  {
    id: 12, subject: 'chemistry', type: 'paper',
    title: 'JEE Main Chemistry PYQs (2019–2024)',
    desc: 'Chapter-wise JEE Main Chemistry questions with video solutions. Focus on NCERT-based questions.',
    source: 'NTA Official',
    href: 'https://jeemain.nta.ac.in/',
  },

  // ── Maths ────────────────────────────────────────────────────────────────────
  {
    id: 13, subject: 'maths', type: 'book',
    title: 'NCERT Mathematics (Class 11)',
    desc: 'Sets, Trigonometry, Sequences, Straight Lines, Permutations — all JEE basics from NCERT.',
    source: 'ncert.nic.in',
    href: 'https://ncert.nic.in/textbook.php?kemh1=0-16',
  },
  {
    id: 14, subject: 'maths', type: 'book',
    title: 'NCERT Mathematics (Class 12)',
    desc: 'Relations, Inverse Trig, Matrices, Calculus, and Probability — high-weightage JEE chapters.',
    source: 'ncert.nic.in',
    href: 'https://ncert.nic.in/textbook.php?lemh1=0-13',
  },
  {
    id: 15, subject: 'maths', type: 'video',
    title: 'Vedantu JEE — Maths Playlist',
    desc: 'JEE level Maths lectures from Anand Prakash. Strong on Calculus, Vectors, and 3D Geometry.',
    source: 'YouTube / Vedantu',
    href: 'https://www.youtube.com/@VedantuJEEEnglish',
  },
  {
    id: 16, subject: 'maths', type: 'notes',
    title: 'Calculus Short Notes — Limits, Derivatives, Integration',
    desc: 'Condensed notes covering all Calculus topics asked in JEE with key tricks and traps.',
    source: 'JEE Society',
    href: '#',
  },
  {
    id: 17, subject: 'maths', type: 'formula',
    title: 'Maths Formula Handbook — JEE Complete',
    desc: 'Comprehensive formula list: Trigonometry, Coordinate Geometry, Algebra, Calculus, and Probability.',
    source: 'JEE Society',
    href: '#',
  },
  {
    id: 18, subject: 'maths', type: 'paper',
    title: 'JEE Advanced Maths PYQs (2015–2024)',
    desc: 'Previous year JEE Advanced Maths problems — the best practice for high-difficulty questions.',
    source: 'JEEAdv Official',
    href: 'https://jeeadv.ac.in/pastqppr.html',
  },
];

const TYPE_CONFIG = {
  book:    { label: 'Book / PDF',     color: '#1A7A4A', bg: '#D4EDDA' },
  video:   { label: 'Video Lecture',  color: '#7B3F00', bg: '#FFE8CC' },
  notes:   { label: 'Notes',          color: '#004085', bg: '#CCE5FF' },
  formula: { label: 'Formula Sheet',  color: '#721C24', bg: '#F8D7DA' },
  paper:   { label: 'PYQ Paper',      color: '#383D41', bg: '#E2E3E5' },
};

const SUBJECT_TABS = [
  { key: 'all',       label: 'All Resources' },
  { key: 'physics',   label: 'Physics' },
  { key: 'chemistry', label: 'Chemistry' },
  { key: 'maths',     label: 'Mathematics' },
];

const TYPE_FILTERS = [
  { key: 'all',    label: 'All Types' },
  { key: 'book',   label: 'Books / PDFs' },
  { key: 'video',  label: 'Videos' },
  { key: 'notes',  label: 'Notes' },
  { key: 'formula',label: 'Formula Sheets' },
  { key: 'paper',  label: 'PYQ Papers' },
];

export default function FreeResources() {
  const [subject, setSubject] = useState('all');
  const [type, setType] = useState('all');

  const filtered = RESOURCES.filter((r) =>
    (subject === 'all' || r.subject === subject) &&
    (type === 'all' || r.type === type)
  );

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--color-bg)' }}>
      <Navbar />

      {/* Hero */}
      <div style={{
        background: '#fff',
        borderBottom: '1px solid var(--color-border)',
        padding: '56px 0 40px',
      }}>
        <div className="container">
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: '#FFF3CD', color: '#856404',
            padding: '6px 14px', borderRadius: '999px',
            fontSize: '12px', fontWeight: 600,
            textTransform: 'uppercase', letterSpacing: '0.06em',
            marginBottom: '16px',
          }}>
            100% Free
          </div>
          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(28px, 4vw, 48px)',
            color: 'var(--color-text)',
            marginBottom: '12px',
            lineHeight: 1.15,
          }}>
            Free JEE Resources
          </h1>
          <p style={{
            color: 'var(--color-text-muted)',
            fontSize: '16px',
            maxWidth: '540px',
            lineHeight: 1.7,
          }}>
            Curated books, video lectures, formula sheets, notes, and previous year papers — everything you need, all in one place.
          </p>

          {/* Stats row */}
          <div style={{ display: 'flex', gap: '32px', marginTop: '32px', flexWrap: 'wrap' }}>
            {[
              { label: 'Resources', value: RESOURCES.length },
              { label: 'Subjects', value: 3 },
              { label: 'PYQ Papers', value: RESOURCES.filter(r => r.type === 'paper').length },
              { label: 'Formula Sheets', value: RESOURCES.filter(r => r.type === 'formula').length },
            ].map((s) => (
              <div key={s.label}>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '28px', fontWeight: 700, color: 'var(--color-primary)', lineHeight: 1 }}>
                  {s.value}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', fontWeight: 500, marginTop: '4px' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ flex: 1, padding: '40px 0' }}>
        <div className="container">

          {/* Subject tabs */}
          <div style={{ display: 'flex', gap: '0', marginBottom: '24px', borderBottom: '2px solid var(--color-border)', overflowX: 'auto' }}>
            {SUBJECT_TABS.map((t) => (
              <button
                key={t.key}
                onClick={() => setSubject(t.key)}
                style={{
                  padding: '12px 24px', border: 'none', background: 'none',
                  fontFamily: 'var(--font-body)', fontSize: '14px', fontWeight: 600,
                  cursor: 'pointer', whiteSpace: 'nowrap',
                  color: subject === t.key ? 'var(--color-primary)' : 'var(--color-text-muted)',
                  borderBottom: subject === t.key ? '2px solid var(--color-primary)' : '2px solid transparent',
                  marginBottom: '-2px', transition: 'color 0.2s',
                }}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Type filter pills */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '28px' }}>
            {TYPE_FILTERS.map((f) => (
              <button
                key={f.key}
                onClick={() => setType(f.key)}
                style={{
                  padding: '6px 16px', borderRadius: '999px',
                  border: `1.5px solid ${type === f.key ? 'var(--color-primary)' : 'var(--color-border)'}`,
                  background: type === f.key ? 'var(--color-primary)' : '#fff',
                  color: type === f.key ? '#fff' : 'var(--color-text-muted)',
                  fontSize: '13px', fontWeight: 500,
                  cursor: 'pointer', fontFamily: 'var(--font-body)',
                  transition: 'all 0.15s',
                }}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Result count */}
          <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '20px' }}>
            Showing <strong style={{ color: 'var(--color-text)' }}>{filtered.length}</strong> resource{filtered.length !== 1 ? 's' : ''}
          </p>

          {/* Resource grid */}
          {filtered.length === 0 ? (
            <div style={{
              textAlign: 'center', padding: '64px 24px',
              background: '#fff', borderRadius: '8px',
              border: '1px solid var(--color-border)',
            }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>📭</div>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '15px' }}>No resources match this filter.</p>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '20px',
            }}>
              {filtered.map((r) => (
                <ResourceCard key={r.id} resource={r} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ResourceCard({ resource: r }) {
  const typeConf = TYPE_CONFIG[r.type];
  const subjectEmoji = { physics: '⚛️', chemistry: '🧪', maths: '📐' }[r.subject];
  const isExternal = r.href !== '#';

  return (
    <div style={{
      background: '#fff',
      border: '1px solid var(--color-border)',
      borderRadius: '8px',
      padding: '22px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      transition: 'box-shadow 0.2s, transform 0.2s',
    }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
        e.currentTarget.style.transform = 'translateY(-2px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {/* Top row: type badge + subject emoji */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{
          padding: '3px 10px', borderRadius: '4px',
          fontSize: '11px', fontWeight: 700,
          background: typeConf.bg, color: typeConf.color,
          letterSpacing: '0.04em',
        }}>
          {typeConf.label}
        </span>
        <span style={{ fontSize: '20px' }}>{subjectEmoji}</span>
      </div>

      {/* Title */}
      <h3 style={{
        fontFamily: 'var(--font-heading)',
        fontSize: '16px',
        color: 'var(--color-text)',
        lineHeight: 1.35,
        margin: 0,
      }}>
        {r.title}
      </h3>

      {/* Description */}
      <p style={{
        fontSize: '13px',
        color: 'var(--color-text-muted)',
        lineHeight: 1.65,
        margin: 0,
        flex: 1,
      }}>
        {r.desc}
      </p>

      {/* Footer: source + CTA */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        paddingTop: '12px', borderTop: '1px solid var(--color-border)',
      }}>
        <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', fontWeight: 500 }}>
          {r.source}
        </span>
        <a
          href={r.href}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '4px',
            background: isExternal ? 'var(--color-primary)' : 'var(--color-border)',
            color: isExternal ? '#fff' : 'var(--color-text-muted)',
            padding: '6px 14px', borderRadius: '4px',
            fontSize: '12px', fontWeight: 600,
            textDecoration: 'none', letterSpacing: '0.04em',
            cursor: isExternal ? 'pointer' : 'default',
            transition: 'opacity 0.15s',
          }}
          onMouseEnter={(e) => { if (isExternal) e.currentTarget.style.opacity = '0.85'; }}
          onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
          onClick={!isExternal ? (e) => e.preventDefault() : undefined}
        >
          {isExternal ? 'Open →' : 'Coming Soon'}
        </a>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import useAuthStore from '../../store/authStore';

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  const navLinks = () => {
    if (!user) return [];
    if (user.role === 'mentor') return [
      { label: 'Dashboard', to: '/mentor/dashboard' },
      { label: 'My Students', to: '/mentor/students' },
    ];
    if (user.role === 'student') return [
      { label: 'Dashboard', to: '/student/dashboard' },
      { label: 'Complaints', to: '/student/complaint' },
    ];
    if (user.role === 'admin') return [
      { label: 'Dashboard', to: '/admin/dashboard' },
    ];
    return [];
  };

  return (
    <nav style={{
      background: '#fff',
      borderBottom: '1px solid var(--color-border)',
      position: 'sticky', top: 0, zIndex: 100,
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
        <Link to="/" style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', fontWeight: 700, color: 'var(--color-primary)', letterSpacing: '-0.5px' }}>
          JEE Society
        </Link>

        {/* Desktop nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '28px' }} className="nav-desktop">
          <Link
            to="/resources"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '14px',
              fontWeight: 500,
              color: location.pathname === '/resources' ? 'var(--color-primary)' : 'var(--color-text)',
              transition: 'color 0.2s',
            }}
          >
            Free Resources
          </Link>
          {navLinks().map((link) => (
            <Link
              key={link.to}
              to={link.to}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '14px',
                fontWeight: 500,
                color: location.pathname === link.to ? 'var(--color-primary)' : 'var(--color-text)',
                transition: 'color 0.2s',
              }}
            >
              {link.label}
            </Link>
          ))}
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>
                {user.name}
              </span>
              <button
                onClick={handleLogout}
                style={{
                  background: 'none', border: '1px solid var(--color-border)',
                  borderRadius: '4px', padding: '6px 14px',
                  fontSize: '13px', cursor: 'pointer',
                  fontFamily: 'var(--font-body)',
                  color: 'var(--color-text-muted)',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => { e.target.style.borderColor = 'var(--color-primary)'; e.target.style.color = 'var(--color-primary)'; }}
                onMouseLeave={(e) => { e.target.style.borderColor = 'var(--color-border)'; e.target.style.color = 'var(--color-text-muted)'; }}
              >
                Logout
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '12px' }}>
              <Link to="/mentor/login" style={{ fontSize: '14px', color: 'var(--color-text-muted)', fontWeight: 500 }}>
                Mentor Login
              </Link>
              <Link to="/mentor/signup" style={{
                background: 'var(--color-primary)', color: '#fff',
                padding: '8px 18px', borderRadius: '4px', fontWeight: 600,
                letterSpacing: '0.05em', textTransform: 'uppercase', fontSize: '12px',
              }}>
                Mentor Signup
              </Link>
            </div>
          )}
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ display: 'none', background: 'none', border: 'none', fontSize: '24px', cursor: 'pointer' }}
          className="nav-hamburger"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          borderTop: '1px solid var(--color-border)',
          padding: '16px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          background: '#fff',
        }}>
          <Link to="/resources" onClick={() => setMenuOpen(false)}
            style={{ fontSize: '15px', color: location.pathname === '/resources' ? 'var(--color-primary)' : 'var(--color-text)', padding: '8px 0' }}>
            Free Resources
          </Link>
          {navLinks().map((link) => (
            <Link key={link.to} to={link.to} onClick={() => setMenuOpen(false)}
              style={{ fontSize: '15px', color: 'var(--color-text)', padding: '8px 0' }}>
              {link.label}
            </Link>
          ))}
          {user ? (
            <button onClick={handleLogout} style={{
              background: 'none', border: 'none', textAlign: 'left',
              fontSize: '15px', color: 'var(--color-primary)', padding: '8px 0', cursor: 'pointer',
            }}>
              Logout
            </button>
          ) : (
            <>
              <Link to="/mentor/login" onClick={() => setMenuOpen(false)} style={{ fontSize: '15px', color: 'var(--color-text)' }}>Mentor Login</Link>
              <Link to="/mentor/signup" onClick={() => setMenuOpen(false)} style={{ fontSize: '15px', color: 'var(--color-primary)' }}>Mentor Signup</Link>
            </>
          )}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  );
}

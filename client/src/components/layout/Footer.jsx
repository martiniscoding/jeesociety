import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{
      background: '#1A1A1A',
      color: '#9A9A9A',
      padding: '48px 0 24px',
      marginTop: 'auto',
    }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '32px', marginBottom: '40px' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '24px', color: 'var(--color-primary)', marginBottom: '8px' }}>
              JEE Society
            </div>
            <p style={{ fontSize: '13px', maxWidth: '260px', lineHeight: 1.7 }}>
              Connecting JEE aspirants with top IIT mentors for personalized guidance.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '48px', flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#fff', marginBottom: '12px' }}>
                For Students
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <Link to="/student/quiz" style={{ fontSize: '13px', color: '#9A9A9A', transition: 'color 0.2s' }}>Find a Mentor</Link>
              </div>
            </div>
            <div>
              <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#fff', marginBottom: '12px' }}>
                For Mentors
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <Link to="/mentor/signup" style={{ fontSize: '13px', color: '#9A9A9A' }}>Become a Mentor</Link>
                <Link to="/mentor/login" style={{ fontSize: '13px', color: '#9A9A9A' }}>Mentor Login</Link>
              </div>
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #2A2A2A', paddingTop: '20px', textAlign: 'center', fontSize: '12px' }}>
          © {new Date().getFullYear()} JEE Society. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

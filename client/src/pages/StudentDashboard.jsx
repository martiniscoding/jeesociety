import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';
import { getStudentMentor } from '../api';
import useAuthStore from '../store/authStore';

const SUBJECT_LABELS = { physics: 'Physics', chemistry: 'Chemistry', maths: 'Mathematics' };
const MODE_LABELS = { online: 'Online', offline: 'Offline', both: 'Online & Offline' };

export default function StudentDashboard() {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [mentor, setMentor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStudentMentor()
      .then(({ data }) => setMentor(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <><Navbar /><Spinner /></>;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--color-bg)' }}>
      <Navbar />

      <div style={{ flex: 1, padding: '40px 0' }}>
        <div className="container">
          <div style={{ marginBottom: '32px' }}>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(24px, 3vw, 36px)', color: 'var(--color-text)', marginBottom: '6px' }}>
              Welcome, {user?.name?.split(' ')[0]} 👋
            </h1>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>
              {mentor ? 'Your mentor is assigned and ready to guide you.' : 'You haven\'t selected a mentor yet.'}
            </p>
          </div>

          {mentor ? (
            <div style={{ maxWidth: '640px' }}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                background: '#D4EDDA', color: '#1A7A4A',
                padding: '6px 14px', borderRadius: '999px',
                fontSize: '12px', fontWeight: 600, marginBottom: '20px',
                textTransform: 'uppercase', letterSpacing: '0.06em',
              }}>
                ✓ Your Mentor
              </div>

              <Card style={{ padding: '28px', marginBottom: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px', flexWrap: 'wrap' }}>
                  <div style={{
                    width: '80px', height: '80px', borderRadius: '50%',
                    background: 'var(--color-primary)', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', overflow: 'hidden', flexShrink: 0,
                    border: '3px solid var(--color-border)',
                  }}>
                    {mentor.user?.profile_photo_url ? (
                      <img src={mentor.user.profile_photo_url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <span style={{ color: '#fff', fontSize: '28px', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
                        {mentor.user?.name?.[0]}
                      </span>
                    )}
                  </div>

                  <div style={{ flex: 1 }}>
                    <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', color: 'var(--color-text)', marginBottom: '8px' }}>
                      {mentor.user?.name}
                    </h2>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
                      {(Array.isArray(mentor.subject_strength) ? mentor.subject_strength : []).map(s => (
                        <Badge key={s} variant="subject">{SUBJECT_LABELS[s] || s}</Badge>
                      ))}
                      <Badge variant="mode">{MODE_LABELS[mentor.study_mode] || mentor.study_mode}</Badge>
                      <Badge variant="type">{{ fresher: 'Fresher', dropper: 'Dropper' }[mentor.fresher_or_dropper]}</Badge>
                    </div>
                    <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', lineHeight: 1.7 }}>
                      {mentor.description}
                    </p>
                  </div>
                </div>

                <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid var(--color-border)', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <div>
                    <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      Email
                    </div>
                    <div style={{ fontSize: '14px', color: 'var(--color-text)', marginTop: '2px' }}>{mentor.user?.email}</div>
                  </div>
                </div>
              </Card>

              <Link to="/student/complaint">
                <Button variant="secondary">File a Complaint</Button>
              </Link>
            </div>
          ) : (
            <Card style={{ padding: '48px', textAlign: 'center', maxWidth: '480px' }}>
              <div style={{ fontSize: '56px', marginBottom: '20px' }}>🎯</div>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '24px', color: 'var(--color-text)', marginBottom: '12px' }}>
                No mentor assigned yet
              </h2>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', marginBottom: '24px', lineHeight: 1.7 }}>
                Take our quick quiz to find your perfect IIT mentor based on your preparation profile.
              </p>
              <Button onClick={() => navigate('/student/quiz')}>Find My Mentor</Button>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

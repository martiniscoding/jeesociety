import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';
import Badge from '../components/ui/Badge';
import { getMentorProfile } from '../api';
import useAuthStore from '../store/authStore';

export default function MentorDashboard() {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMentorProfile()
      .then(({ data }) => setProfile(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <><Navbar /><Spinner /></>;

  const isComplete = profile?.is_profile_complete;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--color-bg)' }}>
      <Navbar />

      <div style={{ flex: 1, padding: '40px 0' }}>
        <div className="container">
          {/* Welcome */}
          <div style={{ marginBottom: '32px' }}>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(24px, 3vw, 36px)', color: 'var(--color-text)', marginBottom: '6px' }}>
              Welcome back, {user?.name?.split(' ')[0]} 👋
            </h1>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>
              {isComplete ? 'Your profile is live and accepting students.' : 'Complete your profile to start receiving students.'}
            </p>
          </div>

          {/* Incomplete banner */}
          {!isComplete && (
            <div style={{
              background: '#FFF8E1',
              border: '1px solid #F5D775',
              borderLeft: '4px solid #D4AF37',
              borderRadius: '6px',
              padding: '16px 20px',
              marginBottom: '28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
            }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '14px', color: '#856404' }}>Profile Incomplete</div>
                <div style={{ fontSize: '13px', color: '#856404', marginTop: '2px' }}>
                  Complete your mentor profile to start receiving student matches.
                </div>
              </div>
              <Button onClick={() => navigate('/mentor/onboarding')} size="sm"
                style={{ background: '#D4AF37', color: '#1A1A1A' }}>
                Complete Profile
              </Button>
            </div>
          )}

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '36px' }}>
            <StatCard label="Students Assigned" value={profile?.student_count || 0} />
            {isComplete && (
              <>
                <StatCard label="Subjects" value={
                  Array.isArray(profile?.subject_strength)
                    ? profile.subject_strength.map(s => ({ physics: 'Phy', chemistry: 'Chem', maths: 'Maths' }[s])).join(' + ')
                    : '—'
                } />
                <StatCard label="Study Mode" value={
                  { online: 'Online', offline: 'Offline', both: 'Both' }[profile?.study_mode] || '—'
                } />
                <StatCard label="Profile Status" value="Active" valueColor="var(--color-success)" />
              </>
            )}
          </div>

          {/* Profile card */}
          {isComplete && (
            <Card style={{ padding: '28px', maxWidth: '600px' }}>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '20px', marginBottom: '20px', color: 'var(--color-text)' }}>
                Your Mentor Profile
              </h2>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px', flexWrap: 'wrap' }}>
                <div style={{
                  width: '72px', height: '72px', borderRadius: '50%',
                  background: 'var(--color-primary)', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', flexShrink: 0, overflow: 'hidden',
                  border: '3px solid var(--color-border)',
                }}>
                  {profile?.user?.profile_photo_url ? (
                    <img src={profile.user.profile_photo_url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <span style={{ color: '#fff', fontSize: '24px', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
                      {user?.name?.[0]}
                    </span>
                  )}
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '18px', marginBottom: '8px' }}>{user?.name}</h3>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
                    {(Array.isArray(profile?.subject_strength) ? profile.subject_strength : []).map(s => (
                      <Badge key={s} variant="subject">{{ physics: 'Physics', chemistry: 'Chemistry', maths: 'Mathematics' }[s]}</Badge>
                    ))}
                    <Badge variant="mode">{{ online: 'Online', offline: 'Offline', both: 'Both' }[profile?.study_mode]}</Badge>
                    <Badge variant="type">{{ fresher: 'Fresher', dropper: 'Dropper' }[profile?.fresher_or_dropper]}</Badge>
                  </div>
                  <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', lineHeight: 1.7 }}>
                    {profile?.description}
                  </p>
                </div>
              </div>
              <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid var(--color-border)' }}>
                <Link to="/mentor/onboarding">
                  <Button variant="secondary" size="sm">Edit Profile</Button>
                </Link>
              </div>
            </Card>
          )}

          {/* Quick link */}
          {isComplete && (
            <div style={{ marginTop: '24px' }}>
              <Link to="/mentor/students">
                <Button variant="ghost">View All Students →</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, valueColor }) {
  return (
    <div style={{
      background: '#fff',
      border: '1px solid var(--color-border)',
      borderLeft: '4px solid var(--color-primary)',
      borderRadius: '6px',
      padding: '20px 24px',
    }}>
      <div style={{
        fontFamily: 'var(--font-heading)',
        fontSize: '32px',
        fontWeight: 700,
        color: valueColor || 'var(--color-primary)',
        lineHeight: 1,
        marginBottom: '6px',
      }}>
        {value}
      </div>
      <div style={{ fontSize: '13px', color: 'var(--color-text-muted)', fontWeight: 500 }}>
        {label}
      </div>
    </div>
  );
}

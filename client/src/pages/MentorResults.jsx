import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

const SUBJECT_LABELS = { physics: 'Physics', chemistry: 'Chemistry', maths: 'Mathematics' };
const MODE_LABELS = { online: 'Online', offline: 'Offline', both: 'Online & Offline' };
const TYPE_LABELS = { fresher: 'Fresher', dropper: 'Dropper' };

function SubjectBadges({ subjects }) {
  const arr = Array.isArray(subjects) ? subjects : subjects ? [subjects] : [];
  return (
    <>{arr.map((s) => <Badge key={s} variant="subject">{SUBJECT_LABELS[s] || s}</Badge>)}</>
  );
}

export default function MentorResults() {
  const navigate = useNavigate();
  const [mentors, setMentors] = useState([]);

  useEffect(() => {
    const data = localStorage.getItem('jee_mentor_matches');
    if (!data) navigate('/student/quiz');
    else setMentors(JSON.parse(data));
  }, [navigate]);

  if (!mentors.length) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />

      <div style={{ flex: 1, padding: '56px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div style={{
              display: 'inline-block',
              background: '#FFF0F2', color: 'var(--color-primary)',
              padding: '6px 16px', borderRadius: '999px',
              fontSize: '12px', fontWeight: 600, letterSpacing: '0.08em',
              textTransform: 'uppercase', marginBottom: '16px',
            }}>
              Your Matches Are Ready
            </div>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(28px, 4vw, 42px)', color: 'var(--color-text)', marginBottom: '10px' }}>
              Your Top 3 Mentor Matches
            </h1>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '15px' }}>
              Ranked by how closely they align with your profile
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '28px', maxWidth: '1000px', margin: '0 auto' }}>
            {mentors.map((mentor, i) => (
              <MentorCard key={mentor.id} mentor={mentor} rank={i + 1} onSelect={() => navigate(`/payment/${mentor.id}`)} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Button variant="ghost" onClick={() => navigate('/student/quiz')}>
              Retake Quiz
            </Button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

function MentorCard({ mentor, rank, onSelect }) {
  const photoUrl = mentor.user?.profile_photo_url
    ? mentor.user.profile_photo_url
    : null;

  const matchScore = mentor.score;
  const maxScore = 6;
  const pct = Math.round((matchScore / maxScore) * 100);

  return (
    <Card hover style={{ position: 'relative', overflow: 'hidden' }}>
      {rank === 1 && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          height: '3px', background: 'linear-gradient(90deg, var(--color-primary), var(--color-gold))',
        }} />
      )}
      {rank === 1 && (
        <div style={{
          position: 'absolute', top: '12px', right: '12px',
          background: 'var(--color-gold)', color: '#1A1A1A',
          fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em',
          padding: '3px 10px', borderRadius: '999px', textTransform: 'uppercase',
        }}>
          Best Match
        </div>
      )}

      <div style={{ padding: '28px' }}>
        {/* Avatar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
          <div style={{
            width: '64px', height: '64px', borderRadius: '50%',
            background: photoUrl ? 'transparent' : 'var(--color-primary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            overflow: 'hidden', flexShrink: 0,
            border: '3px solid var(--color-border)',
          }}>
            {photoUrl ? (
              <img src={photoUrl} alt={mentor.user?.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <span style={{ color: '#fff', fontSize: '22px', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
                {mentor.user?.name?.[0] || 'M'}
              </span>
            )}
          </div>
          <div>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '18px', color: 'var(--color-text)', marginBottom: '4px' }}>
              {mentor.user?.name || 'Mentor'}
            </h3>
            <p style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
              Currently mentoring {mentor.student_count} student{mentor.student_count !== 1 ? 's' : ''}
            </p>
          </div>
        </div>

        {/* Badges */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
          <SubjectBadges subjects={mentor.subject_strength} />
          <Badge variant="mode">{MODE_LABELS[mentor.study_mode] || mentor.study_mode}</Badge>
          <Badge variant="type">{TYPE_LABELS[mentor.fresher_or_dropper] || mentor.fresher_or_dropper}</Badge>
        </div>

        {/* Bio */}
        <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', lineHeight: 1.7, marginBottom: '20px', minHeight: '60px' }}>
          {mentor.description || 'Experienced IIT mentor ready to guide you.'}
        </p>

        {/* Match score */}
        <div style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
            <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Match Score
            </span>
            <span style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-primary)' }}>{pct}%</span>
          </div>
          <div style={{ height: '4px', background: '#F0E8E8', borderRadius: '2px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${pct}%`, background: 'var(--color-primary)', borderRadius: '2px' }} />
          </div>
        </div>

        <Button onClick={onSelect} style={{ width: '100%' }}>
          Select This Mentor
        </Button>
      </div>
    </Card>
  );
}

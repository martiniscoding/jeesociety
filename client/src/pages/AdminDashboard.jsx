import React, { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';
import Card from '../components/ui/Card';
import { useToast } from '../components/ui/Toast';
import { getAdminStats, getAdminMentors, getAdminComplaints, resolveComplaint } from '../api';

const SUBJECT_LABELS = { physics: 'Physics', chemistry: 'Chemistry', maths: 'Mathematics' };
const MODE_LABELS = { online: 'Online', offline: 'Offline', both: 'Both' };

export default function AdminDashboard() {
  const toast = useToast();
  const [stats, setStats] = useState(null);
  const [mentors, setMentors] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('mentors');

  const fetchAll = async () => {
    try {
      const [sRes, mRes, cRes] = await Promise.all([getAdminStats(), getAdminMentors(), getAdminComplaints()]);
      setStats(sRes.data);
      setMentors(mRes.data);
      setComplaints(cRes.data);
    } catch (err) {
      toast('Failed to load data', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const handleResolve = async (id) => {
    try {
      await resolveComplaint(id);
      toast('Complaint marked as resolved.', 'success');
      fetchAll();
    } catch {
      toast('Failed to resolve', 'error');
    }
  };

  if (loading) return <><Navbar /><Spinner /></>;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--color-bg)' }}>
      <Navbar />
      <div style={{ flex: 1, padding: '40px 0' }}>
        <div className="container">
          <div style={{ marginBottom: '32px' }}>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(24px, 3vw, 36px)', color: 'var(--color-text)', marginBottom: '6px' }}>
              Admin Dashboard
            </h1>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>Platform overview and management</p>
          </div>

          {/* Stats */}
          {stats && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '36px' }}>
              {[
                { label: 'Total Mentors', value: stats.totalMentors },
                { label: 'Total Students', value: stats.totalStudents },
                { label: 'Active Matches', value: stats.activeMatches },
                { label: 'Open Complaints', value: stats.openComplaints, alert: stats.openComplaints > 0 },
              ].map((s) => (
                <div key={s.label} style={{
                  background: '#fff',
                  border: `1px solid ${s.alert ? 'rgba(192,0,26,0.2)' : 'var(--color-border)'}`,
                  borderLeft: `4px solid ${s.alert ? 'var(--color-primary)' : 'var(--color-primary)'}`,
                  borderRadius: '6px',
                  padding: '20px 24px',
                }}>
                  <div style={{
                    fontFamily: 'var(--font-heading)', fontSize: '36px',
                    fontWeight: 700, color: s.alert ? 'var(--color-primary)' : 'var(--color-primary)',
                    lineHeight: 1, marginBottom: '6px',
                  }}>
                    {s.value}
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--color-text-muted)', fontWeight: 500 }}>{s.label}</div>
                </div>
              ))}
            </div>
          )}

          {/* Tabs */}
          <div style={{ display: 'flex', gap: '0', marginBottom: '24px', borderBottom: '2px solid var(--color-border)' }}>
            {[{ key: 'mentors', label: `Mentors (${mentors.length})` }, { key: 'complaints', label: `Complaints (${complaints.length})` }].map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                style={{
                  padding: '12px 24px', border: 'none', background: 'none',
                  fontFamily: 'var(--font-body)', fontSize: '14px', fontWeight: 600,
                  cursor: 'pointer', color: tab === t.key ? 'var(--color-primary)' : 'var(--color-text-muted)',
                  borderBottom: tab === t.key ? '2px solid var(--color-primary)' : '2px solid transparent',
                  marginBottom: '-2px', transition: 'color 0.2s',
                }}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Mentors Table */}
          {tab === 'mentors' && (
            <div style={{ background: '#fff', border: '1px solid var(--color-border)', borderRadius: '8px', overflow: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--color-border)', background: '#FAF7F2' }}>
                    {['Mentor', 'Subject', 'Mode', 'Type', 'Students', 'Status'].map((h) => (
                      <th key={h} style={{
                        padding: '14px 16px', textAlign: 'left',
                        fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em',
                        textTransform: 'uppercase', color: 'var(--color-text-muted)',
                      }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {mentors.map((m, i) => (
                    <tr key={m.id} style={{ borderBottom: i < mentors.length - 1 ? '1px solid var(--color-border)' : 'none' }}>
                      <td style={{ padding: '14px 16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <div style={{
                            width: '32px', height: '32px', borderRadius: '50%',
                            background: 'var(--color-primary)', display: 'flex', alignItems: 'center',
                            justifyContent: 'center', color: '#fff', fontSize: '12px', fontWeight: 700,
                            overflow: 'hidden', flexShrink: 0,
                          }}>
                            {m.user?.profile_photo_url ? (
                              <img src={m.user.profile_photo_url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            ) : m.user?.name?.[0]}
                          </div>
                          <div>
                            <div style={{ fontSize: '13px', fontWeight: 600 }}>{m.user?.name}</div>
                            <div style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>{m.user?.email}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        {Array.isArray(m.subject_strength) && m.subject_strength.length
                          ? <div style={{display:'flex',gap:'4px',flexWrap:'wrap'}}>{m.subject_strength.map(s => <Badge key={s} variant="subject">{SUBJECT_LABELS[s]||s}</Badge>)}</div>
                          : '—'}
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        {m.study_mode ? <Badge variant="mode">{MODE_LABELS[m.study_mode] || m.study_mode}</Badge> : '—'}
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        {m.fresher_or_dropper ? <Badge variant="type">{{ fresher: 'Fresher', dropper: 'Dropper' }[m.fresher_or_dropper]}</Badge> : '—'}
                      </td>
                      <td style={{ padding: '14px 16px', fontSize: '14px', fontWeight: 600, color: 'var(--color-primary)' }}>
                        {m.student_count}
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        <Badge variant={m.is_profile_complete ? 'resolved' : 'open'}>
                          {m.is_profile_complete ? 'Active' : 'Incomplete'}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Complaints */}
          {tab === 'complaints' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {complaints.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '48px', background: '#fff', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>No complaints filed yet.</p>
                </div>
              ) : (
                complaints.map((c) => (
                  <Card key={c.id} style={{ padding: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '12px' }}>
                      <div>
                        <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '2px' }}>
                          {c.student?.user?.name} <span style={{ color: 'var(--color-text-muted)', fontWeight: 400 }}>→</span> {c.mentor?.user?.name}
                        </div>
                        <div style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                          {new Date(c.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Badge variant={c.status === 'resolved' ? 'resolved' : 'open'}>{c.status}</Badge>
                        {c.status === 'open' && (
                          <Button size="sm" variant="secondary" onClick={() => handleResolve(c.id)}>
                            Resolve
                          </Button>
                        )}
                      </div>
                    </div>
                    <p style={{ fontSize: '13px', color: 'var(--color-text)', lineHeight: 1.7 }}>{c.complaint_text}</p>
                  </Card>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

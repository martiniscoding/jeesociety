import React, { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import Spinner from '../components/ui/Spinner';
import { useToast } from '../components/ui/Toast';
import { getStudentMentor, fileComplaint, getStudentComplaints } from '../api';

export default function StudentComplaint() {
  const toast = useToast();
  const [mentor, setMentor] = useState(null);
  const [complaints, setComplaints] = useState([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const fetchData = async () => {
    try {
      const [mRes, cRes] = await Promise.all([getStudentMentor(), getStudentComplaints()]);
      setMentor(mRes.data);
      setComplaints(cRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim() || text.length < 20) {
      toast('Please describe your complaint in at least 20 characters.', 'error');
      return;
    }
    if (!mentor) {
      toast('No mentor assigned to complain about.', 'error');
      return;
    }
    setSubmitting(true);
    try {
      await fileComplaint({ mentor_id: mentor.id, complaint_text: text });
      toast('Complaint submitted successfully.', 'success');
      setText('');
      fetchData();
    } catch (err) {
      toast(err.response?.data?.message || 'Failed to submit', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <><Navbar /><Spinner /></>;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--color-bg)' }}>
      <Navbar />
      <div style={{ flex: 1, padding: '40px 0' }}>
        <div className="container" style={{ maxWidth: '680px' }}>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '32px', color: 'var(--color-text)', marginBottom: '8px' }}>
            File a Complaint
          </h1>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '32px', fontSize: '14px' }}>
            Report any issues with your mentor and our team will review and respond.
          </p>

          {!mentor ? (
            <div style={{ background: '#FFF8E1', border: '1px solid #F5D775', borderRadius: '8px', padding: '20px', marginBottom: '32px' }}>
              <p style={{ color: '#856404', fontSize: '14px' }}>
                You don't have a mentor assigned yet. You can only file complaints after mentor assignment.
              </p>
            </div>
          ) : (
            <Card style={{ padding: '24px', marginBottom: '32px' }}>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '18px', marginBottom: '20px', color: 'var(--color-text)' }}>
                New Complaint
              </h2>

              <div style={{ marginBottom: '16px', padding: '12px 16px', background: '#FAF7F2', borderRadius: '6px', border: '1px solid var(--color-border)' }}>
                <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>
                  Mentor
                </div>
                <div style={{ fontSize: '14px', fontWeight: 500 }}>{mentor.user?.name}</div>
              </div>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <Input
                  as="textarea"
                  label="Describe the Issue"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Describe the issue you're facing with your mentor in detail..."
                  style={{ minHeight: '140px' }}
                />
                <Button type="submit" loading={submitting} disabled={!text.trim()}>
                  Submit Complaint
                </Button>
              </form>
            </Card>
          )}

          {/* Past Complaints */}
          <div>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', color: 'var(--color-text)', marginBottom: '16px' }}>
              Your Complaints
            </h2>
            {complaints.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px', background: '#fff', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>No complaints filed yet.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {complaints.map((c) => (
                  <Card key={c.id} style={{ padding: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px', flexWrap: 'wrap', gap: '8px' }}>
                      <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
                        Against: <strong>{c.mentor?.user?.name}</strong> ·{' '}
                        {new Date(c.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </div>
                      <Badge variant={c.status === 'resolved' ? 'resolved' : 'open'}>{c.status}</Badge>
                    </div>
                    <p style={{ fontSize: '13px', color: 'var(--color-text)', lineHeight: 1.7 }}>{c.complaint_text}</p>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

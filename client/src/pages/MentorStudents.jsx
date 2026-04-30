import React, { useEffect, useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Spinner from '../components/ui/Spinner';
import Badge from '../components/ui/Badge';
import { getMentorStudents } from '../api';

export default function MentorStudents() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMentorStudents()
      .then(({ data }) => setRecords(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <><Navbar /><Spinner /></>;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--color-bg)' }}>
      <Navbar />
      <div style={{ flex: 1, padding: '40px 0' }}>
        <div className="container">
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '32px', color: 'var(--color-text)', marginBottom: '8px' }}>
            My Students
          </h1>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '32px', fontSize: '14px' }}>
            {records.length} student{records.length !== 1 ? 's' : ''} assigned to you
          </p>

          {records.length === 0 ? (
            <div style={{
              textAlign: 'center', padding: '60px', background: '#fff',
              borderRadius: '8px', border: '1px solid var(--color-border)',
            }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>👥</div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', color: 'var(--color-text)', marginBottom: '8px' }}>
                No students yet
              </h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>
                Students will appear here once they select and pay for your mentorship.
              </p>
            </div>
          ) : (
            <div style={{ background: '#fff', border: '1px solid var(--color-border)', borderRadius: '8px', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--color-border)', background: '#FAF7F2' }}>
                    {['Student', 'Email', 'Assigned', 'Payment'].map((h) => (
                      <th key={h} style={{
                        padding: '14px 20px', textAlign: 'left',
                        fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em',
                        textTransform: 'uppercase', color: 'var(--color-text-muted)',
                      }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {records.map((r, i) => (
                    <tr key={r.id} style={{ borderBottom: i < records.length - 1 ? '1px solid var(--color-border)' : 'none' }}>
                      <td style={{ padding: '16px 20px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <div style={{
                            width: '36px', height: '36px', borderRadius: '50%',
                            background: 'var(--color-primary)', display: 'flex',
                            alignItems: 'center', justifyContent: 'center',
                            color: '#fff', fontSize: '14px', fontWeight: 700,
                            fontFamily: 'var(--font-heading)', flexShrink: 0,
                          }}>
                            {r.student?.user?.name?.[0] || 'S'}
                          </div>
                          <span style={{ fontSize: '14px', fontWeight: 500 }}>
                            {r.student?.user?.name || 'Student'}
                          </span>
                        </div>
                      </td>
                      <td style={{ padding: '16px 20px', fontSize: '13px', color: 'var(--color-text-muted)' }}>
                        {r.student?.user?.email}
                      </td>
                      <td style={{ padding: '16px 20px', fontSize: '13px', color: 'var(--color-text-muted)' }}>
                        {new Date(r.assigned_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </td>
                      <td style={{ padding: '16px 20px' }}>
                        <Badge variant={r.payment_status === 'paid' ? 'paid' : 'pending'}>
                          {r.payment_status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

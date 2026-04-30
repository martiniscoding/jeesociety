import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { useToast } from '../components/ui/Toast';
import useAuthStore from '../store/authStore';
import { adminLogin } from '../api';

export default function AdminLogin() {
  const navigate = useNavigate();
  const toast = useToast();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await adminLogin(form);
      setAuth(data.user, data.token);
      navigate('/admin/dashboard');
    } catch (err) {
      toast(err.response?.data?.message || 'Invalid credentials', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: '#1A1A1A', padding: '16px',
    }}>
      <div style={{ width: '100%', maxWidth: '380px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ fontFamily: 'var(--font-heading)', fontSize: '28px', color: 'var(--color-primary)', marginBottom: '6px' }}>
            JEE Society
          </div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', color: '#fff', marginBottom: '4px' }}>
            Admin Portal
          </h1>
          <p style={{ color: '#6B6B6B', fontSize: '13px' }}>Restricted access — authorised personnel only</p>
        </div>

        <div style={{ background: '#242424', border: '1px solid #333', borderRadius: '10px', padding: '32px' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ fontSize: '13px', fontWeight: 600, color: '#9A9A9A', display: 'block', marginBottom: '6px' }}>
                Admin Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="admin@jeesociety.com"
                required
                style={{
                  width: '100%', padding: '11px 14px',
                  border: '1px solid #444', borderRadius: '4px',
                  fontFamily: 'var(--font-body)', fontSize: '14px',
                  color: '#fff', background: '#1A1A1A', outline: 'none',
                }}
              />
            </div>
            <div>
              <label style={{ fontSize: '13px', fontWeight: 600, color: '#9A9A9A', display: 'block', marginBottom: '6px' }}>
                Password
              </label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                required
                style={{
                  width: '100%', padding: '11px 14px',
                  border: '1px solid #444', borderRadius: '4px',
                  fontFamily: 'var(--font-body)', fontSize: '14px',
                  color: '#fff', background: '#1A1A1A', outline: 'none',
                }}
              />
            </div>
            <Button type="submit" loading={loading} style={{ width: '100%', marginTop: '8px' }}>
              Sign In as Admin
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}

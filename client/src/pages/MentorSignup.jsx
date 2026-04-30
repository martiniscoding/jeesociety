import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { useToast } from '../components/ui/Toast';
import useAuthStore from '../store/authStore';
import { mentorRegister } from '../api';

export default function MentorSignup() {
  const navigate = useNavigate();
  const toast = useToast();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.includes('@')) e.email = 'Valid email required';
    if (form.password.length < 6) e.password = 'Minimum 6 characters';
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('name', form.name);
      fd.append('email', form.email);
      fd.append('password', form.password);
      if (photo) fd.append('profile_photo', photo);

      const { data } = await mentorRegister(fd);
      setAuth(data.user, data.token);
      toast('Account created! Set up your mentor profile.', 'success');
      navigate('/mentor/onboarding');
    } catch (err) {
      toast(err.response?.data?.message || 'Registration failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 16px' }}>
        <div style={{ width: '100%', maxWidth: '440px' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '32px', color: 'var(--color-text)', marginBottom: '8px' }}>
              Become a Mentor
            </h1>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>
              Share your IIT journey. Guide the next generation.
            </p>
          </div>

          <div style={{ background: '#fff', border: '1px solid var(--color-border)', borderRadius: '10px', padding: '36px' }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <Input label="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Arjun Sharma" required error={errors.name} />
              <Input label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="arjun@example.com" required error={errors.email} />
              <Input label="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Min. 6 characters" required error={errors.password} />
              <Input label="Confirm Password" type="password" value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                placeholder="Re-enter password" required error={errors.confirm} />

              <div>
                <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text)', display: 'block', marginBottom: '6px' }}>
                  Profile Photo <span style={{ color: 'var(--color-text-muted)', fontWeight: 400 }}>(optional)</span>
                </label>
                <input type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files[0])}
                  style={{ fontSize: '13px', color: 'var(--color-text-muted)' }} />
                {photo && <p style={{ fontSize: '12px', color: 'var(--color-success)', marginTop: '4px' }}>✓ {photo.name}</p>}
              </div>

              <Button type="submit" loading={loading} style={{ width: '100%', marginTop: '8px' }}>
                Create Mentor Account
              </Button>
            </form>

            <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '13px', color: 'var(--color-text-muted)' }}>
              Already have an account?{' '}
              <Link to="/mentor/login" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Login</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

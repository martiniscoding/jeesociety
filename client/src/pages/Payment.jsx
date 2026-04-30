import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import { useToast } from '../components/ui/Toast';
import useAuthStore from '../store/authStore';
import { studentRegister, createOrder, completePayment, deleteStudentAccount } from '../api';

const SUBJECT_LABELS = { physics: 'Physics', chemistry: 'Chemistry', maths: 'Mathematics' };
const MODE_LABELS = { online: 'Online', offline: 'Offline', both: 'Online & Offline' };

function SubjectBadges({ subjects }) {
  const arr = Array.isArray(subjects) ? subjects : subjects ? [subjects] : [];
  return <>{arr.map((s) => <Badge key={s} variant="subject">{SUBJECT_LABELS[s] || s}</Badge>)}</>;
}

export default function Payment() {
  const { mentorId } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { user, token, setAuth } = useAuthStore();
  const isLoggedIn = !!(user?.role === 'student' && token);

  const [mentor, setMentor] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [pendingPayment, setPendingPayment] = useState(null);

  useEffect(() => {
    const matches = JSON.parse(localStorage.getItem('jee_mentor_matches') || '[]');
    const found = matches.find((m) => m.id === mentorId);
    if (!found) navigate('/student/quiz');
    else setMentor(found);
  }, [mentorId, navigate]);

  // Open Razorpay once we have both token and order ready
  useEffect(() => {
    if (!pendingPayment) return;
    openRazorpay(pendingPayment.token, pendingPayment.order);
  }, [pendingPayment]);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.includes('@')) e.email = 'Valid email required';
    if (!/^\d{10}$/.test(form.phone.trim())) e.phone = 'Enter a valid 10-digit phone number';
    if (form.password.length < 6) e.password = 'Minimum 6 characters';
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePay = async () => {
    setLoading(true);
    await runPaymentFlow(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await runPaymentFlow(false);
  };

  const runPaymentFlow = async (alreadyLoggedIn) => {

    // Step 1 — Register or reuse existing session
    let authData;

    if (alreadyLoggedIn) {
      authData = { user, token };
    } else {
      try {
        const quizAnswers = JSON.parse(localStorage.getItem('jee_quiz_answers') || '{}');
        const res = await studentRegister({
          name: form.name,
          email: form.email,
          phone: form.phone,
          password: form.password,
          ...quizAnswers,
        });
        authData = res.data;
        setAuth(authData.user, authData.token);
      } catch (err) {
        toast(err.response?.data?.message || 'Registration failed. Please try again.', 'error');
        setLoading(false);
        return;
      }
    }

    // Step 2 — Create Razorpay order
    let order;
    try {
      const res = await createOrder({ mentor_id: mentorId });
      order = res.data;
    } catch (err) {
      if (!alreadyLoggedIn) {
        await deleteStudentAccount().catch(() => {});
        useAuthStore.getState().logout();
      }
      toast(err.response?.data?.message || 'Failed to create payment order. Please try again.', 'error');
      setLoading(false);
      return;
    }

    if (order.mock) {
      await handlePaymentComplete(
        { razorpay_order_id: order.id, razorpay_payment_id: `mock_pay_${Date.now()}`, razorpay_signature: 'mock' },
        authData.token
      );
      return;
    }

    // Step 3 — Open Razorpay
    setPendingPayment({ token: authData.token, order });
  };

  const openRazorpay = (token, order) => {
    const rzp = new window.Razorpay({
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      order_id: order.id,
      amount: order.amount,
      currency: 'INR',
      name: 'JEE Society',
      description: 'Mentorship Fee',
      theme: { color: '#C0001A' },
      prefill: { name: form.name, email: form.email },
      handler: async (response) => {
        await handlePaymentComplete(response, token);
      },
      modal: {
        ondismiss: () => {
          toast('Payment cancelled. You can try again.', 'error');
          setLoading(false);
          setPendingPayment(null);
        },
      },
    });
    rzp.open();
  };

  const handlePaymentComplete = async (paymentResponse, token) => {
    try {
      // Step 4 — Verify payment + assign mentor on backend
      await completePayment({
        razorpay_order_id: paymentResponse.razorpay_order_id,
        razorpay_payment_id: paymentResponse.razorpay_payment_id,
        razorpay_signature: paymentResponse.razorpay_signature,
        mentor_id: mentorId,
      });

      // Clean up localStorage
      localStorage.removeItem('jee_quiz_answers');
      localStorage.removeItem('jee_mentor_matches');

      toast('Payment successful! Your mentor has been assigned.', 'success');

      // Step 5 — Go directly to dashboard
      navigate('/student/dashboard');
    } catch (err) {
      toast(err.response?.data?.message || 'Payment verification failed. Contact support.', 'error');
      setLoading(false);
      setPendingPayment(null);
    }
  };

  if (!mentor) return null;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--color-bg)' }}>
      <Navbar />

      <div style={{ flex: 1, padding: '48px 16px' }}>
        <div className="container" style={{ maxWidth: '960px' }}>

          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(26px, 4vw, 38px)', color: 'var(--color-text)', marginBottom: '8px' }}>
              One Step Away From Your Mentor
            </h1>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '15px' }}>
              {isLoggedIn ? 'Complete your payment to get started' : 'Create your account and complete payment to get started'}
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px', alignItems: 'start' }}>

            {/* Left — Mentor summary + price */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Mentor card */}
              <Card style={{ padding: '24px' }}>
                <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: '16px' }}>
                  Your Selected Mentor
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
                  <div style={{
                    width: '56px', height: '56px', borderRadius: '50%',
                    background: 'var(--color-primary)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    overflow: 'hidden', flexShrink: 0,
                  }}>
                    {mentor.user?.profile_photo_url ? (
                      <img src={mentor.user.profile_photo_url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <span style={{ color: '#fff', fontSize: '20px', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
                        {mentor.user?.name?.[0] || 'M'}
                      </span>
                    )}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-heading)', fontSize: '18px', fontWeight: 600, color: 'var(--color-text)' }}>
                      {mentor.user?.name}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                      {mentor.student_count} student{mentor.student_count !== 1 ? 's' : ''} mentored
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  <SubjectBadges subjects={mentor.subject_strength} />
                  <Badge variant="mode">{MODE_LABELS[mentor.study_mode] || mentor.study_mode}</Badge>
                </div>
                {mentor.description && (
                  <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', lineHeight: 1.7, marginTop: '14px' }}>
                    {mentor.description}
                  </p>
                )}
              </Card>

              {/* Price card */}
              <Card style={{ padding: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span style={{ fontSize: '14px', color: 'var(--color-text)' }}>Mentorship Fee</span>
                  <span style={{ fontFamily: 'var(--font-heading)', fontSize: '28px', fontWeight: 700, color: 'var(--color-primary)' }}>
                    ₹999
                  </span>
                </div>
                <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {['One-time payment', 'Lifetime mentor access', 'Secure Razorpay checkout'].map((item) => (
                    <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--color-text-muted)' }}>
                      <span style={{ color: 'var(--color-success)', fontWeight: 700 }}>✓</span>
                      {item}
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Right — Pay or Register */}
            {isLoggedIn ? (
              <Card style={{ padding: '32px' }}>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', color: 'var(--color-text)', marginBottom: '6px' }}>
                  Complete Payment
                </h2>
                <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '24px' }}>
                  Logged in as <strong>{user.name}</strong>
                </p>

                <div style={{ background: '#F8F9FA', borderRadius: '6px', padding: '16px', marginBottom: '24px', fontSize: '13px', color: 'var(--color-text-muted)', lineHeight: 1.7 }}>
                  You already have an account. Click below to proceed directly to payment.
                </div>

                <Button
                  onClick={handlePay}
                  loading={loading}
                  style={{ width: '100%', padding: '15px', fontSize: '14px' }}
                >
                  Pay ₹999
                </Button>

                <p style={{ textAlign: 'center', marginTop: '16px', fontSize: '12px', color: 'var(--color-text-muted)' }}>
                  Secured by Razorpay · 256-bit SSL Encryption
                </p>
              </Card>
            ) : (
              <Card style={{ padding: '32px' }}>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', color: 'var(--color-text)', marginBottom: '6px' }}>
                  Create Your Account
                </h2>
                <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '24px' }}>
                  You'll be taken to payment immediately after
                </p>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  <Input
                    label="Full Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    required
                    error={errors.name}
                  />
                  <Input
                    label="Email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="your@email.com"
                    required
                    error={errors.email}
                  />
                  <Input
                    label="Phone Number"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                    placeholder="10-digit mobile number"
                    required
                    error={errors.phone}
                  />
                  <Input
                    label="Password"
                    type="password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="Min. 6 characters"
                    required
                    error={errors.password}
                  />
                  <Input
                    label="Confirm Password"
                    type="password"
                    value={form.confirm}
                    onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                    placeholder="Re-enter password"
                    required
                    error={errors.confirm}
                  />

                  <Button
                    type="submit"
                    loading={loading}
                    style={{ width: '100%', padding: '15px', fontSize: '14px', marginTop: '8px' }}
                  >
                    Register & Pay ₹999
                  </Button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '16px', fontSize: '12px', color: 'var(--color-text-muted)' }}>
                  Secured by Razorpay · 256-bit SSL Encryption
                </p>
              </Card>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

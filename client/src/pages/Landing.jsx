import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/ui/Button';

const stats = [
  { value: '500+', label: 'Students Mentored' },
  { value: '98%', label: 'Satisfaction Rate' },
  { value: '50+', label: 'IIT Mentors' },
  { value: '8+', label: 'Years Experience' },
];

const steps = [
  { icon: '📝', title: 'Take the Quiz', desc: 'Answer 6 questions about your preparation — subject weaknesses, study mode, and more.' },
  { icon: '🎯', title: 'Get Matched', desc: 'Our algorithm scores and ranks mentors based on your exact profile for the best fit.' },
  { icon: '🚀', title: 'Start Learning', desc: 'Choose your mentor, complete the payment, and start your guided JEE journey today.' },
];

const testimonials = [
  { name: 'Rahul Gupta', rank: 'AIR 342, IIT Bombay', text: 'JEE Society matched me with the perfect physics mentor. His guidance changed how I approach problem-solving entirely.' },
  { name: 'Meera Joshi', rank: 'AIR 891, IIT Delhi', text: 'As a dropper, I needed someone who understood my journey. My mentor had gone through the same — and that made all the difference.' },
  { name: 'Aarav Sethi', rank: 'AIR 1204, IIT Madras', text: "The matching was spot on. My mentor's study strategy for chemistry was exactly what I needed to crack organic." },
];

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />

      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #1A1A1A 0%, #2D0008 60%, #1A1A1A 100%)',
        color: '#fff',
        padding: '100px 0 80px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Geometric overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(192,0,26,0.15) 0%, transparent 50%),
                            radial-gradient(circle at 80% 20%, rgba(212,175,55,0.08) 0%, transparent 40%)`,
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.04,
          backgroundImage: `repeating-linear-gradient(60deg, #fff 0, #fff 1px, transparent 0, transparent 50%)`,
          backgroundSize: '20px 20px',
          pointerEvents: 'none',
        }} />

        <div className="container" style={{ textAlign: 'center', position: 'relative' }}>
          <div style={{
            display: 'inline-block',
            background: 'rgba(192,0,26,0.2)',
            border: '1px solid rgba(192,0,26,0.4)',
            borderRadius: '999px',
            padding: '6px 18px',
            fontSize: '12px',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#FF8A9A',
            fontWeight: 600,
            marginBottom: '24px',
          }}>
            India's Premium JEE Mentor Platform
          </div>

          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(36px, 6vw, 72px)',
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: '20px',
            color: '#fff',
          }}>
            Find Your IIT JEE<br />
            <span style={{ color: 'var(--color-primary)' }}>Mentor</span>
          </h1>

          <p style={{
            fontSize: 'clamp(16px, 2vw, 20px)',
            color: '#B0B0B0',
            maxWidth: '540px',
            margin: '0 auto 40px',
            lineHeight: 1.7,
          }}>
            Get matched with a proven IIT mentor who's walked your exact path. Personalized guidance, proven strategies, real results.
          </p>

          <Button size="lg" onClick={() => navigate('/student/quiz')}
            style={{ fontSize: '15px', padding: '18px 48px', letterSpacing: '0.1em' }}>
            Get Mentorship — Free Match
          </Button>

          <p style={{ marginTop: '16px', fontSize: '13px', color: '#6B6B6B' }}>
            No account needed to find your match
          </p>
        </div>
      </section>

      {/* Stats bar */}
      <section style={{ background: '#fff', boxShadow: '0 4px 24px rgba(0,0,0,0.08)', position: 'relative', zIndex: 1 }}>
        <div className="container" style={{ padding: '0 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0' }}>
            {stats.map((s, i) => (
              <div key={i} style={{
                textAlign: 'center',
                padding: '28px 16px',
                borderRight: i < stats.length - 1 ? '1px solid var(--color-border)' : 'none',
              }}>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '36px', fontWeight: 700, color: 'var(--color-primary)', lineHeight: 1 }}>
                  {s.value}
                </div>
                <div style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginTop: '6px', fontWeight: 500 }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(28px, 4vw, 42px)', color: 'var(--color-text)', marginBottom: '12px' }}>
              How It Works
            </h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '16px' }}>Three steps to your perfect mentor</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '32px' }}>
            {steps.map((step, i) => (
              <div key={i} style={{
                textAlign: 'center',
                padding: '40px 32px',
                background: '#fff',
                borderRadius: '8px',
                border: '1px solid var(--color-border)',
                position: 'relative',
              }}>
                <div style={{
                  width: '56px', height: '56px',
                  background: '#FFF0F2',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 20px',
                  fontSize: '24px',
                }}>
                  {step.icon}
                </div>
                <div style={{
                  position: 'absolute', top: '20px', left: '20px',
                  fontFamily: 'var(--font-heading)', fontSize: '48px', fontWeight: 800,
                  color: 'var(--color-primary)', opacity: 0.06, lineHeight: 1,
                }}>
                  {i + 1}
                </div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '22px', marginBottom: '10px', color: 'var(--color-text)' }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', lineHeight: 1.7 }}>{step.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Button onClick={() => navigate('/student/quiz')} size="lg">
              Start Your Free Match Now
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '80px 0', background: '#1A1A1A' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(26px, 4vw, 40px)', color: '#fff', marginBottom: '8px' }}>
              Students Who Made It
            </h2>
            <p style={{ color: '#6B6B6B', fontSize: '15px' }}>Hear from those who found their mentor through JEE Society</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {testimonials.map((t, i) => (
              <div key={i} style={{
                background: '#242424',
                border: '1px solid #333',
                borderRadius: '8px',
                padding: '28px',
              }}>
                <div style={{ fontSize: '28px', color: 'var(--color-primary)', fontFamily: 'var(--font-heading)', marginBottom: '12px', lineHeight: 1 }}>
                  "
                </div>
                <p style={{ fontSize: '14px', color: '#C0C0C0', lineHeight: 1.8, marginBottom: '20px' }}>{t.text}</p>
                <div>
                  <div style={{ fontWeight: 600, color: '#fff', fontSize: '14px' }}>{t.name}</div>
                  <div style={{ fontSize: '12px', color: 'var(--color-gold)' }}>{t.rank}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ padding: '72px 0', background: 'var(--color-primary)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(26px, 4vw, 42px)', color: '#fff', marginBottom: '16px' }}>
            Ready to Find Your Perfect Mentor?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.75)', marginBottom: '36px', fontSize: '16px' }}>
            Join 500+ students who found their IIT mentor through JEE Society
          </p>
          <Button
            onClick={() => navigate('/student/quiz')}
            style={{ background: '#fff', color: 'var(--color-primary)', fontSize: '14px', padding: '16px 40px' }}
          >
            Find My Mentor
          </Button>
        </div>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 640px) {
          section > .container > div[style*="grid-template-columns: repeat(4"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </div>
  );
}

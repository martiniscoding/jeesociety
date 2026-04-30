import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import ProgressBar from '../components/ui/ProgressBar';
import OptionCard from '../components/quiz/OptionCard';
import BookSelector from '../components/quiz/BookSelector';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useToast } from '../components/ui/Toast';
import { matchMentors } from '../api';

const TOTAL = 6;

export default function StudentQuiz() {
  const navigate = useNavigate();
  const toast = useToast();

  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    weak_subject: '',
    study_mode: '',
    fresher_or_dropper: '',
    daily_hours: '',
    books_solved: [],
    prep_description: '',
  });
  const [loading, setLoading] = useState(false);
  const [analysing, setAnalysing] = useState(false);

  const set = (key, val) => setAnswers((p) => ({ ...p, [key]: val }));

  const canNext = () => {
    if (step === 1) return !!answers.weak_subject;
    if (step === 2) return !!answers.study_mode;
    if (step === 3) return !!answers.fresher_or_dropper;
    if (step === 4) return !!answers.daily_hours;
    if (step === 5) return true;
    if (step === 6) return answers.prep_description.length >= 100;
    return true;
  };

  const handleNext = async () => {
    if (step < TOTAL) {
      setStep((s) => s + 1);
    } else {
      await handleMatch();
    }
  };

  const handleMatch = async () => {
    setLoading(true);
    setAnalysing(true);
    try {
      // Save quiz answers to localStorage for later registration
      localStorage.setItem('jee_quiz_answers', JSON.stringify(answers));

      // Artificial "AI analysis" delay for UX
      const [{ data }] = await Promise.all([
        matchMentors({
          weak_subject: answers.weak_subject,
          study_mode: answers.study_mode,
          fresher_or_dropper: answers.fresher_or_dropper,
        }),
        new Promise((r) => setTimeout(r, 2500)),
      ]);

      localStorage.setItem('jee_mentor_matches', JSON.stringify(data));
      navigate('/mentors/results');
    } catch (err) {
      toast('Something went wrong. Please try again.', 'error');
    } finally {
      setLoading(false);
      setAnalysing(false);
    }
  };

  if (analysing) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '24px' }}>
          <div style={{
            width: '64px', height: '64px',
            border: '4px solid rgba(192,0,26,0.15)',
            borderTop: '4px solid var(--color-primary)',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite',
          }} />
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '26px', color: 'var(--color-text)', marginBottom: '8px' }}>
              Analysing your profile
              <AnimatedDots />
            </h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>
              Finding your top 3 mentor matches based on your answers
            </p>
          </div>
        </div>
      </div>
    );
  }

  const stepContent = () => {
    switch (step) {
      case 1:
        return (
          <QuizStep title="What is your weakest subject?" subtitle="We'll find you a mentor who excels in exactly this area">
            {[
              { label: 'Physics', icon: '⚛️', value: 'physics' },
              { label: 'Chemistry', icon: '🧪', value: 'chemistry' },
              { label: 'Mathematics', icon: '📐', value: 'maths' },
            ].map((o) => (
              <OptionCard key={o.value} icon={o.icon} label={o.label}
                selected={answers.weak_subject === o.value}
                onClick={() => set('weak_subject', o.value)} />
            ))}
          </QuizStep>
        );
      case 2:
        return (
          <QuizStep title="What mode of studying are you following?" subtitle="Choose the learning format that suits you">
            {[
              { label: 'Online', icon: '💻', value: 'online' },
              { label: 'Offline / Coaching', icon: '🏫', value: 'offline' },
              { label: 'Self Study', icon: '📖', value: 'self_study' },
            ].map((o) => (
              <OptionCard key={o.value} icon={o.icon} label={o.label}
                selected={answers.study_mode === o.value}
                onClick={() => set('study_mode', o.value)} />
            ))}
          </QuizStep>
        );
      case 3:
        return (
          <QuizStep title="Are you a Fresher or Dropper?" subtitle="This helps us find mentors who understand your exact situation">
            {[
              { label: 'Fresher (1st attempt)', icon: '🌱', value: 'fresher' },
              { label: 'Dropper (Repeating year)', icon: '🔁', value: 'dropper' },
            ].map((o) => (
              <OptionCard key={o.value} icon={o.icon} label={o.label}
                selected={answers.fresher_or_dropper === o.value}
                onClick={() => set('fresher_or_dropper', o.value)} />
            ))}
          </QuizStep>
        );
      case 4:
        return (
          <QuizStep title="How many hours do you study daily?" subtitle="Helps us understand your study intensity">
            {[
              { label: 'Less than 4 hours', icon: '⏱️', value: 'less_than_4' },
              { label: 'More than 4 hours', icon: '⏰', value: 'more_than_4' },
              { label: 'Between 8–10 hours', icon: '🕐', value: '8_to_10' },
            ].map((o) => (
              <OptionCard key={o.value} icon={o.icon} label={o.label}
                selected={answers.daily_hours === o.value}
                onClick={() => set('daily_hours', o.value)} />
            ))}
          </QuizStep>
        );
      case 5:
        return (
          <QuizStep title="Which books do you solve?" subtitle="Select all that apply — this helps personalize your match">
            <BookSelector selected={answers.books_solved} onChange={(v) => set('books_solved', v)} />
          </QuizStep>
        );
      case 6:
        return (
          <QuizStep title="Tell us about your JEE preparation in detail" subtitle="We'll analyse this to find your perfect mentor">
            <Input
              as="textarea"
              value={answers.prep_description}
              onChange={(e) => set('prep_description', e.target.value)}
              placeholder="Describe where you stand right now, what's holding you back, and what kind of guidance you're looking for..."
              style={{ minHeight: '180px' }}
            />
            <p style={{ fontSize: '12px', color: answers.prep_description.length < 100 ? 'var(--color-text-muted)' : 'var(--color-success)', marginTop: '6px' }}>
              {answers.prep_description.length}/100 characters minimum
            </p>
          </QuizStep>
        );
      default:
        return null;
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--color-bg)' }}>
      <Navbar />
      <ProgressBar current={step} total={TOTAL} />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 16px' }}>
        <div style={{ width: '100%', maxWidth: '560px' }}>
          <div style={{ marginBottom: '10px', fontSize: '13px', color: 'var(--color-text-muted)', textAlign: 'center' }}>
            Step {step} of {TOTAL}
          </div>

          <div className="slide-in" key={step}>
            {stepContent()}
          </div>

          <div style={{ display: 'flex', gap: '12px', marginTop: '32px', justifyContent: 'space-between' }}>
            {step > 1 && (
              <Button variant="secondary" onClick={() => setStep((s) => s - 1)}>
                ← Back
              </Button>
            )}
            <Button
              onClick={handleNext}
              disabled={!canNext()}
              loading={loading}
              style={{ marginLeft: 'auto' }}
            >
              {step === TOTAL ? 'Find My Mentor →' : 'Next →'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function QuizStep({ title, subtitle, children }) {
  return (
    <div>
      <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(22px, 3vw, 28px)', color: 'var(--color-text)', marginBottom: '8px', textAlign: 'center' }}>
        {title}
      </h2>
      {subtitle && <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', textAlign: 'center', marginBottom: '28px' }}>{subtitle}</p>}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {children}
      </div>
    </div>
  );
}

function AnimatedDots() {
  const [dots, setDots] = useState('.');
  React.useEffect(() => {
    const id = setInterval(() => setDots((d) => d.length >= 3 ? '.' : d + '.'), 500);
    return () => clearInterval(id);
  }, []);
  return <span>{dots}</span>;
}

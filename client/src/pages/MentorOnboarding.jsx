import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import ProgressBar from '../components/ui/ProgressBar';
import OptionCard from '../components/quiz/OptionCard';
import BookSelector from '../components/quiz/BookSelector';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useToast } from '../components/ui/Toast';
import { updateMentorProfile } from '../api';

const TOTAL = 6;

export default function MentorOnboarding() {
  const navigate = useNavigate();
  const toast = useToast();

  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    subject_strength: '',
    study_mode: '',
    fresher_or_dropper: '',
    daily_hours: '',
    books_used: [],
    description: '',
  });
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);

  const set = (key, val) => setAnswers((p) => ({ ...p, [key]: val }));

  const canNext = () => {
    if (step === 1) return Array.isArray(answers.subject_strength) && answers.subject_strength.length === 2;
    if (step === 2) return !!answers.study_mode;
    if (step === 3) return !!answers.fresher_or_dropper;
    if (step === 4) return !!answers.daily_hours;
    if (step === 5) return true;
    if (step === 6) return answers.description.length >= 30;
    return true;
  };

  const handleNext = () => {
    if (step < TOTAL) setStep((s) => s + 1);
    else handleSubmit();
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('subject_strength', JSON.stringify(answers.subject_strength));
      fd.append('study_mode', answers.study_mode);
      fd.append('fresher_or_dropper', answers.fresher_or_dropper);
      fd.append('daily_hours', answers.daily_hours);
      fd.append('books_used', JSON.stringify(answers.books_used));
      fd.append('description', answers.description);
      if (photo) fd.append('profile_photo', photo);

      await updateMentorProfile(fd);
      toast('Profile complete! You can now receive students.', 'success');
      navigate('/mentor/dashboard');
    } catch (err) {
      toast(err.response?.data?.message || 'Failed to save profile', 'error');
    } finally {
      setLoading(false);
    }
  };

  const stepContent = () => {
    switch (step) {
      case 1:
        return (
          <QuizStep title="Which 2 subjects are your strongest?" subtitle="You will be matched with students weak in either of these subjects">
            {[
              { label: 'Physics & Chemistry', icon: '⚛️🧪', value: ['physics', 'chemistry'] },
              { label: 'Physics & Mathematics', icon: '⚛️📐', value: ['physics', 'maths'] },
              { label: 'Chemistry & Mathematics', icon: '🧪📐', value: ['chemistry', 'maths'] },
            ].map((o) => (
              <OptionCard key={o.label} icon={o.icon} label={o.label}
                selected={JSON.stringify(answers.subject_strength) === JSON.stringify(o.value)}
                onClick={() => set('subject_strength', o.value)} />
            ))}
          </QuizStep>
        );
      case 2:
        return (
          <QuizStep title="What mode of study did you follow?" subtitle="We'll match you with students who prefer your style">
            {[
              { label: 'Online', icon: '💻', value: 'online' },
              { label: 'Offline', icon: '📚', value: 'offline' },
              { label: 'Both', icon: '🔄', value: 'both' },
            ].map((o) => (
              <OptionCard key={o.value} icon={o.icon} label={o.label}
                selected={answers.study_mode === o.value}
                onClick={() => set('study_mode', o.value)} />
            ))}
          </QuizStep>
        );
      case 3:
        return (
          <QuizStep title="Were you a Dropper or Fresher?" subtitle="Your journey shapes the kind of students you can guide best">
            {[
              { label: 'Fresher (1st attempt)', icon: '🌱', value: 'fresher' },
              { label: 'Dropper (Repeated)', icon: '🔁', value: 'dropper' },
            ].map((o) => (
              <OptionCard key={o.value} icon={o.icon} label={o.label}
                selected={answers.fresher_or_dropper === o.value}
                onClick={() => set('fresher_or_dropper', o.value)} />
            ))}
          </QuizStep>
        );
      case 4:
        return (
          <QuizStep title="How many hours can you dedicate daily for students?" subtitle="This helps students understand your availability">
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
          <QuizStep title="What books did you use during preparation?" subtitle="Share the resources that helped you crack JEE">
            <BookSelector selected={answers.books_used} onChange={(v) => set('books_used', v)} />
          </QuizStep>
        );
      case 6:
        return (
          <QuizStep title="Write your mentor profile bio" subtitle="This will be visible to students — make it compelling!">
            <Input
              as="textarea"
              value={answers.description}
              onChange={(e) => set('description', e.target.value)}
              placeholder="Describe your JEE journey, what you excel at, and how you'll help your students succeed..."
              style={{ minHeight: '160px' }}
            />
            <p style={{ fontSize: '12px', color: answers.description.length < 30 ? 'var(--color-text-muted)' : 'var(--color-success)', marginTop: '4px' }}>
              {answers.description.length}/30 characters minimum
            </p>
            <div style={{ marginTop: '16px' }}>
              <label style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text)', display: 'block', marginBottom: '6px' }}>
                Profile Photo <span style={{ fontWeight: 400, color: 'var(--color-text-muted)' }}>(optional)</span>
              </label>
              <input type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files[0])}
                style={{ fontSize: '13px', color: 'var(--color-text-muted)' }} />
            </div>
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
              loading={loading && step === TOTAL}
              style={{ marginLeft: 'auto' }}
            >
              {step === TOTAL ? 'Complete Profile' : 'Next →'}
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

import { useState } from 'react';

interface Props {
  taskTitle: string;
  onResult: (status: 'full' | 'partial' | 'cancel') => void;
  onMoodAfter: (mood: string) => void;
}

export default function CompletionModal({ taskTitle, onResult, onMoodAfter }: Props) {
  const [step, setStep] = useState<'check' | 'mood' | 'done'>('check');
  const [message, setMessage] = useState('');

  const handleCheck = (status: 'full' | 'partial' | 'cancel') => {
    if (status === 'cancel') {
      setMessage("No worries — it stays on your list 💪");
      setTimeout(() => onResult('cancel'), 1500);
      return;
    }
    onResult(status);
    setStep('mood');
  };

  const handleMood = (mood: string) => {
    onMoodAfter(mood);
    setStep('done');
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4" style={{ backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)' }}>
      <div className="glass-card p-6 max-w-sm w-full pop-in">
        {step === 'check' && !message && (
          <>
            <h3 className="text-lg font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>Quick check-in ✨</h3>
            <p className="text-sm mb-1" style={{ color: 'var(--text-secondary)' }}>"{taskTitle}"</p>
            <p className="text-sm mb-5" style={{ color: 'var(--text-secondary)' }}>Did you actually complete this?</p>
            <div className="flex flex-col gap-2">
              <button onClick={() => handleCheck('full')} className="gradient-btn py-2.5 text-sm font-medium">✅ Yes, fully done</button>
              <button onClick={() => handleCheck('partial')} className="glass-card py-2.5 text-sm font-medium text-center hover-lift" style={{ color: '#F5A623' }}>⚠️ Partially done</button>
              <button onClick={() => handleCheck('cancel')} className="glass-card py-2.5 text-sm font-medium text-center hover-lift" style={{ color: '#E8593C' }}>❌ Not really</button>
            </div>
          </>
        )}

        {step === 'check' && message && (
          <p className="text-center py-4" style={{ color: 'var(--text-primary)' }}>{message}</p>
        )}

        {step === 'mood' && (
          <>
            <h3 className="text-lg font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>How do you feel now?</h3>
            <div className="flex justify-center gap-4">
              {[
                { emoji: '😊', label: 'Better', key: 'better' },
                { emoji: '😐', label: 'Same', key: 'same' },
                { emoji: '😞', label: 'Worse', key: 'worse' },
              ].map(m => (
                <button
                  key={m.key}
                  onClick={() => handleMood(m.key)}
                  className="glass-card hover-lift px-4 py-3 flex flex-col items-center gap-1"
                  style={{ borderRadius: 16 }}
                >
                  <span className="text-2xl">{m.emoji}</span>
                  <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{m.label}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 'done' && (
          <p className="text-center py-4 text-sm" style={{ color: 'var(--text-primary)' }}>Thanks for checking in! ✨</p>
        )}
      </div>
    </div>
  );
}

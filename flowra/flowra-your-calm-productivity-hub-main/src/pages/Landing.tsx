import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { loadState, saveState } from '@/lib/storage';

const categories = [
  {
    type: 'student' as const,
    emoji: '🎓',
    title: 'Student',
    subtitle: 'Assignments, exams, study sessions',
    tags: ['Study', 'Assignment', 'Exam', 'Revision'],
    color: '#7C6FF7',
    tint: 'rgba(124, 111, 247, 0.08)',
  },
  {
    type: 'professional' as const,
    emoji: '💼',
    title: 'Professional',
    subtitle: 'Meetings, deadlines, deep work',
    tags: ['Meeting', 'Report', 'Email', 'Deadline'],
    color: '#1DB38A',
    tint: 'rgba(29, 179, 138, 0.08)',
  },
  {
    type: 'self-improvement' as const,
    emoji: '🌱',
    title: 'Self-improvement',
    subtitle: 'Habits, goals, personal growth',
    tags: ['Habit', 'Goal', 'Wellness', 'Reading'],
    color: '#F5A623',
    tint: 'rgba(245, 166, 35, 0.08)',
  },
];

export default function Landing() {
  const navigate = useNavigate();
  const [clicking, setClicking] = useState<string | null>(null);

  const state = loadState();
  const hasData = state.userType !== null;

  const handleSelect = (type: 'student' | 'professional' | 'self-improvement') => {
    setClicking(type);

    setTimeout(() => {
      // ✅ VERY IMPORTANT: store current category
      localStorage.setItem('lastUserType', type);

      // Load current state and update
      const s = loadState();
      s.userType = type;

      // Save state (this also updates flowraData)
      saveState(s);

      // Navigate to dashboard
      navigate('/dashboard');
    }, 400);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">

      {/* Floating background blobs */}
      <div className="floating-blob" style={{ width: 400, height: 400, background: 'rgba(124,111,247,0.3)', top: '-10%', left: '-10%', animationDelay: '0s' }} />
      <div className="floating-blob" style={{ width: 350, height: 350, background: 'rgba(29,179,138,0.25)', top: '20%', right: '-5%', animationDelay: '2s' }} />
      <div className="floating-blob" style={{ width: 300, height: 300, background: 'rgba(245,166,35,0.2)', bottom: '10%', left: '20%', animationDelay: '4s' }} />

      {/* Hero */}
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 relative z-10">
        <h1 className="gradient-text text-6xl md:text-[72px] font-bold mb-4 tracking-tight">
          Flowra
        </h1>

        <p className="text-2xl md:text-[28px] font-light mb-3" style={{ color: 'var(--text-primary)' }}>
          Focus on what matters.
        </p>

        <p className="text-base mb-8" style={{ color: 'var(--text-secondary)' }}>
          Work with your energy, not against it.
        </p>

        <ChevronDown className="bounce-down" size={32} style={{ color: 'var(--text-secondary)' }} />
      </div>

      {/* Category Selection */}
      <div className="relative z-10 px-4 pb-32 max-w-4xl mx-auto">
        <h2 className="text-xl md:text-[22px] font-semibold text-center mb-8" style={{ color: 'var(--text-primary)' }}>
          What describes you best?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <button
              key={cat.type}
              onClick={() => handleSelect(cat.type)}
              className={`glass-card glass-card-hover text-left p-6 min-h-[220px] flex flex-col cursor-pointer transition-all duration-200 ${
                clicking === cat.type ? 'pulse-glow scale-[1.02]' : ''
              }`}
              style={{
                borderTop: `3px solid ${cat.color}`,
                background: clicking === cat.type ? cat.tint : undefined,
              }}
            >
              <span className="text-4xl mb-3">{cat.emoji}</span>

              <h3 className="text-xl font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                {cat.title}
              </h3>

              <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
                {cat.subtitle}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {cat.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium px-3 py-1 rounded-full"
                    style={{
                      backgroundColor: `${cat.color}33`,
                      color: cat.color,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Returning User Bar */}
      {hasData && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
          <div className="glass-card px-6 py-3 flex items-center gap-4 text-sm">
            <span style={{ color: 'var(--text-primary)' }}>
              Welcome back! 🔥 {state.streak} day streak · {state.points} points
            </span>

            <button
              onClick={() => navigate('/dashboard')}
              className="font-medium hover:underline transition-all"
              style={{ color: '#7C6FF7' }}
            >
              Go to my dashboard →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
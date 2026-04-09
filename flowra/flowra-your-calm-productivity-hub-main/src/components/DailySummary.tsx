import type { Task } from '@/lib/storage';

const moodEmojis: Record<string, string> = {
  tired: '😴', normal: '😐', focused: '🎯', overwhelmed: '😵', stressed: '😤',
};

interface Props {
  mood: string | null;
  tasks: Task[];
  dailyMoodAfterLog: string[];
}

export default function DailySummary({ mood, tasks, dailyMoodAfterLog }: Props) {
  const completed = tasks.filter(t => t.completed).length;
  const total = tasks.length;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
  const totalTime = tasks.reduce((s, t) => s + t.timeSpentSeconds, 0);
  const hours = Math.floor(totalTime / 3600);
  const mins = Math.floor((totalTime % 3600) / 60);

  const level = pct >= 80 ? 'high' : pct >= 40 ? 'medium' : 'low';
  const levelConfig = {
    high: { color: '#1DB38A', bg: 'rgba(29,179,138,0.15)', label: '🟢 High', message: "Amazing focus today! You're building momentum 💪" },
    medium: { color: '#F5A623', bg: 'rgba(245,166,35,0.15)', label: '🟡 Medium', message: 'Good effort! Every task counts 🌱' },
    low: { color: '#E8593C', bg: 'rgba(232,89,60,0.15)', label: '🔴 Low', message: 'Rest is productive too. Tomorrow is a fresh start 🌙' },
  };

  const lc = levelConfig[level];
  const moodAfterEmojis: Record<string, string> = { better: '😊', same: '😐', worse: '😞' };

  return (
    <section className="glass-card p-5" style={{ borderTop: '3px solid transparent', borderImage: 'linear-gradient(90deg, #7C6FF7, #1DB38A) 1' }}>
      <div className="flex items-center gap-4 mb-4 flex-wrap">
        <span className="text-5xl">{mood ? moodEmojis[mood] || '😐' : '😐'}</span>
        <div>
          <p className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{completed} / {total}</p>
          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>tasks completed</p>
        </div>
        <span className="text-xs font-medium px-3 py-1 rounded-full" style={{ backgroundColor: lc.bg, color: lc.color }}>
          {lc.label}
        </span>
        {totalTime > 0 && (
          <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
            ⏱️ {hours > 0 ? `${hours}h ` : ''}{mins}m focused today
          </span>
        )}
      </div>

      {dailyMoodAfterLog.length > 0 && (
        <div className="flex gap-1 mb-3">
          {dailyMoodAfterLog.map((m, i) => (
            <span key={i} className="text-lg">{moodAfterEmojis[m] || '😐'}</span>
          ))}
        </div>
      )}

      <p className="text-base italic font-light" style={{ color: 'var(--text-primary)' }}>{lc.message}</p>
    </section>
  );
}

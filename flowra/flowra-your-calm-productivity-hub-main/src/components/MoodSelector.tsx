const moods = [
  { key: 'tired', emoji: '😴', label: 'Tired', max: 2, tint: 'rgba(59,139,212,0.15)', border: '#3B8BD4' },
  { key: 'normal', emoji: '😐', label: 'Normal', max: 3, tint: 'rgba(156,163,175,0.15)', border: '#9CA3AF' },
  { key: 'focused', emoji: '🎯', label: 'Focused', max: 5, tint: 'rgba(124,111,247,0.15)', border: '#7C6FF7' },
  { key: 'overwhelmed', emoji: '😵', label: 'Overwhelmed', max: 1, tint: 'rgba(232,89,60,0.15)', border: '#E8593C' },
  { key: 'stressed', emoji: '😤', label: 'Stressed', max: 2, tint: 'rgba(245,166,35,0.15)', border: '#F5A623' },
];

interface Props {
  selected: string | null;
  onSelect: (mood: string) => void;
}

export default function MoodSelector({ selected, onSelect }: Props) {
  return (
    <section className="mb-8">
      <h2 className="shimmer-text text-lg font-semibold mb-4">How are you feeling today?</h2>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        {moods.map((m) => (
          <button
            key={m.key}
            onClick={() => onSelect(m.key)}
            className={`glass-card flex-shrink-0 px-5 py-3 flex flex-col items-center gap-1 cursor-pointer transition-all duration-200 ${
              selected === m.key ? 'scale-105' : ''
            }`}
            style={{
              borderRadius: 16,
              border: selected === m.key ? `2px solid ${m.border}` : undefined,
              background: selected === m.key ? m.tint : undefined,
              boxShadow: selected === m.key ? `0 0 16px ${m.border}40` : undefined,
              minWidth: 100,
            }}
          >
            <span className="text-2xl">{m.emoji}</span>
            <span className="text-xs font-medium" style={{ color: 'var(--text-primary)' }}>{m.label}</span>
            <span className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>max {m.max}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

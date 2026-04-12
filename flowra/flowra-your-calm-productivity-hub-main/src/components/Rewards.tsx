const characters = [
  { emoji: '🦊', name: 'Focus Fox', cost: 0, tagline: 'Sharp and ready' },
  { emoji: '🐼', name: 'Calm Panda', cost: 50, tagline: 'Steady wins the race' },
  { emoji: '🐯', name: 'Energy Tiger', cost: 100, tagline: 'Unstoppable energy' },
];

interface Props {
  points: number;
  streak: number;
  activeCharacter: string;
  onSelectCharacter: (name: string) => void;
}

export default function Rewards({ points, streak, activeCharacter, onSelectCharacter }: Props) {
  return (
    <section className="glass-card overflow-hidden">
      <div className="p-4" style={{ background: 'linear-gradient(135deg, rgba(124,111,247,0.2), rgba(59,139,212,0.15))' }}>
        <h3 className="text-base font-semibold flex items-center gap-1" style={{ color: 'var(--text-primary)' }}>
          ✨ Your Rewards
        </h3>
      </div>
      <div className="p-4">
        <div className="text-center mb-4">
          <span className="gradient-text text-5xl font-bold">{points}</span>
          <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>Total Points</p>
        </div>
        <div className="flex justify-center mb-4">
          <span className="text-sm px-4 py-1.5 rounded-full font-medium" style={{ backgroundColor: 'rgba(245,166,35,0.2)', color: '#F5A623' }}>
            🔥 {streak} Day Streak
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {characters.map(c => {
            const unlocked = points >= c.cost;
            const active = activeCharacter === c.name;
            return (
              <button
                key={c.name}
                onClick={() => unlocked && onSelectCharacter(c.name)}
                disabled={!unlocked}
                className={`glass-card p-3 flex flex-col items-center gap-1 transition-all duration-200 ${active ? 'pulse-glow' : ''} ${!unlocked ? 'opacity-50' : 'hover-lift cursor-pointer'}`}
                style={{ borderRadius: 16, filter: unlocked ? 'none' : 'grayscale(1) blur(1px)' }}
              >
                <span className="text-4xl">{unlocked ? c.emoji : '🔒'}</span>
                <span className="text-[10px] font-semibold" style={{ color: 'var(--text-primary)' }}>{c.name}</span>
                <span className="text-[9px]" style={{ color: 'var(--text-secondary)' }}>
                  {unlocked ? c.tagline : `${c.cost} pts`}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

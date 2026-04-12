import { Sun, Moon } from 'lucide-react';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  userType: string;
  streak: number;
  onSwitchCategory: () => void;
}

const typeConfig: Record<string, { emoji: string; label: string; color: string }> = {
  student: { emoji: '🎓', label: 'Student', color: '#7C6FF7' },
  professional: { emoji: '💼', label: 'Professional', color: '#1DB38A' },
  'self-improvement': { emoji: '🌱', label: 'Self-improvement', color: '#F5A623' },
};

export default function Navbar({ theme, onToggleTheme, userType, streak, onSwitchCategory }: NavbarProps) {
  const config = typeConfig[userType] || typeConfig.student;

  return (
    <nav className="sticky top-0 z-50">
      <div className="animated-gradient-border" />
      <div className="glass-card" style={{ borderRadius: 0 }}>
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="gradient-text text-xl font-bold">Flowra</h1>

          <span
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium px-3 py-1 rounded-full"
            style={{ border: `1.5px solid ${config.color}`, color: config.color }}
          >
            {config.emoji} {config.label}
          </span>

          <div className="flex items-center gap-3">
            <button
              onClick={onToggleTheme}
              className="hover-lift p-2 rounded-full glass-card"
              style={{ borderRadius: '50%' }}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={onSwitchCategory}
              className="text-xs hover:underline hidden sm:block"
              style={{ color: 'var(--text-secondary)' }}
            >
              Switch category
            </button>
            <span className="text-sm px-3 py-1 rounded-full font-medium" style={{ backgroundColor: 'rgba(245,166,35,0.2)', color: '#F5A623' }}>
              🔥 {streak}
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}

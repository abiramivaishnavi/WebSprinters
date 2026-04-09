import { useState, useEffect, useRef } from 'react';
import { Plus, Play, Square, Check } from 'lucide-react';
import type { Task } from '@/lib/storage';
import { CATEGORIES, MOOD_LIMITS } from '@/lib/storage';

interface Props {
  tasks: Task[];
  userType: string;
  mood: string | null;
  onAddTask: (task: Omit<Task, 'id'>) => void;
  onCompleteTask: (id: string) => void;
  onUpdateTaskTime: (id: string, seconds: number) => void;
  onToggleTimer: (id: string) => void;
}

const priorityColors: Record<string, string> = { high: '#E8593C', medium: '#F5A623', low: '#1DB38A' };

export default function TaskDashboard({ tasks, userType, mood, onAddTask, onCompleteTask, onUpdateTaskTime, onToggleTimer }: Props) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState<'high' | 'medium' | 'low'>('medium');
  const categories = CATEGORIES[userType] || [];
  const limit = mood ? MOOD_LIMITS[mood] || 3 : 3;
  const completedCount = tasks.filter(t => t.completed).length;
  const progress = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;

  const activeTasks = tasks.filter(t => !t.completed);
  const canAdd = activeTasks.length < limit;

  const handleAdd = () => {
    if (!title.trim()) return;
    if (!canAdd) return;
    onAddTask({
      title: title.trim(),
      category: category || categories[0] || '',
      priority,
      completed: false,
      completionStatus: null,
      moodAfter: null,
      timeSpentSeconds: 0,
      timerRunning: false,
      timerStartedAt: null,
    });
    setTitle('');
  };

  return (
    <section>
      {/* Input */}
      <div className="glass-card p-4 mb-4">
        <input
          type="text"
          placeholder="What do you need to do?"
          value={title}
          onChange={e => setTitle(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleAdd()}
          className="w-full bg-transparent border rounded-xl px-4 py-2.5 text-sm outline-none mb-3 transition-all"
          style={{ borderColor: 'var(--glass-border)', color: 'var(--text-primary)' }}
        />
        <div className="flex flex-wrap gap-2 items-center">
          <select
            value={category || categories[0]}
            onChange={e => setCategory(e.target.value)}
            className="bg-transparent border rounded-lg px-3 py-1.5 text-xs outline-none"
            style={{ borderColor: 'var(--glass-border)', color: 'var(--text-primary)' }}
          >
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          {(['high', 'medium', 'low'] as const).map(p => (
            <button
              key={p}
              onClick={() => setPriority(p)}
              className="text-xs px-3 py-1.5 rounded-lg font-medium transition-all"
              style={{
                backgroundColor: priority === p ? `${priorityColors[p]}30` : 'transparent',
                color: priority === p ? priorityColors[p] : 'var(--text-secondary)',
                border: `1px solid ${priority === p ? priorityColors[p] : 'transparent'}`,
              }}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
          <button
            onClick={handleAdd}
            disabled={!canAdd || !title.trim()}
            className="gradient-btn ml-auto px-4 py-1.5 text-xs font-medium flex items-center gap-1 disabled:opacity-40"
          >
            <Plus size={14} /> Add Task
          </button>
        </div>
        {!canAdd && (
          <p className="text-xs mt-2" style={{ color: '#E8593C' }}>
            Task limit reached for your current mood ({limit} active tasks max)
          </p>
        )}
      </div>

      {/* Progress */}
      {tasks.length > 0 && (
        <div className="glass-card p-4 mb-4">
          <div className="flex justify-between text-xs mb-2" style={{ color: 'var(--text-secondary)' }}>
            <span>{completedCount} of {tasks.length} tasks done</span>
            <span>{progress}%</span>
          </div>
          <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--glass-border)' }}>
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #7C6FF7, #1DB38A)',
              }}
            />
          </div>
        </div>
      )}

      {/* Task list */}
      <div className="space-y-3">
        {tasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onComplete={() => onCompleteTask(task.id)}
            onUpdateTime={(s) => onUpdateTaskTime(task.id, s)}
            onToggleTimer={() => onToggleTimer(task.id)}
          />
        ))}
      </div>
    </section>
  );
}

function TaskCard({ task, onComplete, onUpdateTime, onToggleTimer }: {
  task: Task;
  onComplete: () => void;
  onUpdateTime: (s: number) => void;
  onToggleTimer: () => void;
}) {
  const [displayTime, setDisplayTime] = useState(task.timeSpentSeconds);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (task.timerRunning && task.timerStartedAt) {
      const tick = () => {
        const elapsed = Math.floor((Date.now() - (task.timerStartedAt || 0)) / 1000);
        setDisplayTime(task.timeSpentSeconds + elapsed);
      };
      tick();
      intervalRef.current = window.setInterval(tick, 1000);
      return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
    } else {
      setDisplayTime(task.timeSpentSeconds);
    }
  }, [task.timerRunning, task.timerStartedAt, task.timeSpentSeconds]);

  const formatTime = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  const priorityColor = priorityColors[task.priority];
  const opacity = task.completed ? 0.5 : 1;

  return (
    <div
      className="glass-card p-4 transition-all duration-200"
      style={{
        borderLeft: `4px solid ${priorityColor}`,
        opacity,
      }}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={onComplete}
          disabled={task.completed}
          className="mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all hover-lift"
          style={{
            borderColor: task.completed ? '#1DB38A' : 'var(--text-secondary)',
            backgroundColor: task.completed ? '#1DB38A' : 'transparent',
          }}
        >
          {task.completed && <Check size={12} color="white" />}
        </button>

        <div className="flex-1 min-w-0">
          <p className={`font-semibold text-sm ${task.completed ? 'line-through' : ''}`} style={{ color: 'var(--text-primary)' }}>
            {task.title}
          </p>
          <div className="flex flex-wrap gap-2 mt-1.5 items-center">
            <span className="text-[10px] px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: `${priorityColor}25`, color: priorityColor }}>
              {task.priority}
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: 'rgba(124,111,247,0.15)', color: '#7C6FF7' }}>
              {task.category}
            </span>
            {task.completionStatus === 'partial' && (
              <span className="text-[10px] px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: 'rgba(245,166,35,0.2)', color: '#F5A623' }}>
                Partial
              </span>
            )}
            {displayTime > 0 && (
              <span className="text-[10px] font-mono" style={{ color: 'var(--text-secondary)' }}>
                ⏱️ {Math.round(displayTime / 60)}m
              </span>
            )}
          </div>
        </div>

        {!task.completed && (
          <div className="flex items-center gap-2">
            {task.timerRunning ? (
              <>
                <span className="text-xs font-mono" style={{ color: '#7C6FF7' }}>{formatTime(displayTime)}</span>
                <button onClick={onToggleTimer} className="hover-lift p-1.5 rounded-lg" style={{ backgroundColor: 'rgba(232,89,60,0.15)' }}>
                  <Square size={14} color="#E8593C" />
                </button>
              </>
            ) : (
              <button onClick={onToggleTimer} className="hover-lift p-1.5 rounded-lg" style={{ backgroundColor: 'rgba(124,111,247,0.15)' }}>
                <Play size={14} color="#7C6FF7" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}



import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import Navbar from '@/components/Navbar';
import MoodSelector from '@/components/MoodSelector';
import TaskDashboard from '@/components/TaskDashboard';
import Rewards from '@/components/Rewards';
import DailySummary from '@/components/DailySummary';
import AIAssistant from '@/components/AIAssistant';
import CompletionModal from '@/components/CompletionModal';
import { loadState, saveState, updateStreak, type AppState, type Task } from '@/lib/storage';

export default function Dashboard() {
  const navigate = useNavigate();
  const [state, setState] = useState<AppState>(() => {
    const s = loadState();
    if (!s.userType) return s;
    return updateStreak(s);
  });
  const [aiOpen, setAiOpen] = useState(false);
  const [aiInitialMsg, setAiInitialMsg] = useState<string | null>(null);
  const [completingTaskId, setCompletingTaskId] = useState<string | null>(null);

  useEffect(() => {
    if (!state.userType) {
      navigate('/');
      return;
    }
    saveState(state);
    // Apply theme
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
  }, [state, navigate]);

  const update = useCallback((partial: Partial<AppState>) => {
    setState(prev => ({ ...prev, ...partial }));
  }, []);

  const toggleTheme = () => {
    update({ theme: state.theme === 'dark' ? 'light' : 'dark' });
  };

  const switchCategory = () => {
    update({ userType: null });
    navigate('/');
  };

  const addTask = (task: Omit<Task, 'id'>) => {
    const newTask: Task = { ...task, id: Date.now().toString() };
    update({ tasks: [...state.tasks, newTask] });
  };

  const completeTask = (id: string) => {
    setCompletingTaskId(id);
  };

  const handleCompletionResult = (status: 'full' | 'partial' | 'cancel') => {
    if (status === 'cancel') {
      setCompletingTaskId(null);
      return;
    }
    const tasks = state.tasks.map(t =>
      t.id === completingTaskId
        ? { ...t, completed: true, completionStatus: status as 'full' | 'partial' }
        : t
    );
    const pointsToAdd = status === 'full' ? 10 : 5;
    let newPoints = state.points + pointsToAdd;

    // Check if all tasks done
    const allDone = tasks.every(t => t.completed);
    if (allDone && tasks.length > 0) {
      newPoints += 20;
      setTimeout(() => {
        confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } });
      }, 300);
    }

    update({ tasks, points: newPoints });
  };

  const handleMoodAfter = (mood: string) => {
    const tasks = state.tasks.map(t =>
      t.id === completingTaskId ? { ...t, moodAfter: mood } : t
    );
    const log = [...state.dailyMoodAfterLog, mood];
    update({ tasks, dailyMoodAfterLog: log });

    if (mood === 'worse') {
      setAiInitialMsg("You're doing more than you think. Take a breath — you just made progress 💙");
      setAiOpen(true);
    }

    setTimeout(() => setCompletingTaskId(null), 1200);
  };

  const toggleTimer = (id: string) => {
    const tasks = state.tasks.map(t => {
      if (t.id !== id) return t;
      if (t.timerRunning && t.timerStartedAt) {
        const elapsed = Math.floor((Date.now() - t.timerStartedAt) / 1000);
        return { ...t, timerRunning: false, timerStartedAt: null, timeSpentSeconds: t.timeSpentSeconds + elapsed };
      }
      return { ...t, timerRunning: true, timerStartedAt: Date.now() };
    });
    update({ tasks });
  };

  const updateTaskTime = (id: string, seconds: number) => {
    const tasks = state.tasks.map(t => t.id === id ? { ...t, timeSpentSeconds: seconds } : t);
    update({ tasks });
  };

  const completingTask = state.tasks.find(t => t.id === completingTaskId);

  return (
    <div className="min-h-screen">
      <Navbar
        theme={state.theme}
        onToggleTheme={toggleTheme}
        userType={state.userType || 'student'}
        streak={state.streak}
        onSwitchCategory={switchCategory}
      />

      <main className="max-w-7xl mx-auto px-4 py-6">
        <MoodSelector selected={state.mood} onSelect={mood => update({ mood })} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <TaskDashboard
              tasks={state.tasks}
              userType={state.userType || 'student'}
              mood={state.mood}
              onAddTask={addTask}
              onCompleteTask={completeTask}
              onUpdateTaskTime={updateTaskTime}
              onToggleTimer={toggleTimer}
            />
          </div>
          <div className="space-y-6">
            <Rewards
              points={state.points}
              streak={state.streak}
              activeCharacter={state.activeCharacter}
              onSelectCharacter={name => update({ activeCharacter: name })}
            />
          </div>
        </div>

        <div className="mt-6">
          <DailySummary mood={state.mood} tasks={state.tasks} dailyMoodAfterLog={state.dailyMoodAfterLog} />
        </div>
      </main>

      {/* AI FAB */}
      <button
        onClick={() => { setAiInitialMsg(null); setAiOpen(true); }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full gradient-btn flex items-center justify-center pulse-glow"
      >
        <Sparkles size={22} />
      </button>

      <AIAssistant open={aiOpen} onClose={() => setAiOpen(false)} initialMessage={aiInitialMsg} />

      {completingTask && (
        <CompletionModal
          taskTitle={completingTask.title}
          onResult={handleCompletionResult}
          onMoodAfter={handleMoodAfter}
        />
      )}
    </div>
  );
}

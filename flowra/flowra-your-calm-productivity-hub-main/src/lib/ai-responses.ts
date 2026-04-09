const MOOD_RESPONSES: Record<string, string> = {
  tired: "Take it slow today. Pick 1–2 tasks that truly matter. Rest is part of the process. 💤",
  stressed: "Breathe. Break your biggest task into 3 tiny steps. Start with the smallest. 🧘",
  overwhelmed: "Do only ONE thing. Close all tabs, pick your most urgent task, and begin. 🎯",
  focused: "You're in the zone! Batch deep work now, save admin tasks for later. ⚡",
  normal: "Solid day ahead. Prioritise your top 3 tasks and check them off one by one. ✅",
};

const PRODUCTIVITY_TIPS = [
  "Try the 2-minute rule: if a task takes under 2 minutes, do it right now. ⏱️",
  "Work in 25-minute sprints with 5-minute breaks — your brain will thank you. 🧠",
  "Start with your hardest task. Everything feels easier after. 💪",
];

const MOTIVATION = [
  "You've already started — that's 90% of the battle. Keep going. 🚀",
  "Every expert was once a beginner. Today's effort is tomorrow's progress. 🌱",
  "Small wins add up. One task done beats zero. ✨",
];

const BURNOUT = [
  "Burnout is real. Take a 15-minute break — no screens, just rest. 🌿",
  "Doing less today means doing more tomorrow. Rest is a strategy. 😌",
];

export function getAIResponse(message: string): string {
  const lower = message.toLowerCase();

  for (const [mood, response] of Object.entries(MOOD_RESPONSES)) {
    if (lower.includes(mood)) return response;
  }

  if (['productive', 'focus', 'tips', 'help', 'how'].some(k => lower.includes(k))) {
    return PRODUCTIVITY_TIPS[Math.floor(Math.random() * PRODUCTIVITY_TIPS.length)];
  }

  if (['motivate', 'give up', "can't", 'hard', 'difficult'].some(k => lower.includes(k))) {
    return MOTIVATION[Math.floor(Math.random() * MOTIVATION.length)];
  }

  if (['burnout', 'exhausted', 'break', 'rest'].some(k => lower.includes(k))) {
    return BURNOUT[Math.floor(Math.random() * BURNOUT.length)];
  }

  return "I'm here to help! Ask me about focus tips, managing stress, or staying motivated. 💙";
}

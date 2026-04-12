const responses = {
  mood: {
    tired: [
      "Take it slow today 😴 Pick just 1–2 tasks that truly matter. Rest is part of the process.",
      "Low energy is a signal, not a failure. Do the smallest task first and build from there.",
      "Being tired means you've been working hard. Be gentle with yourself today 💙"
    ],
    stressed: [
      "Breathe. Break your biggest task into 3 tiny steps. Start with the smallest one 🌿",
      "Stress means you care — but don't let it freeze you. Pick ONE thing and start.",
      "Try the 5-4-3-2-1 method: name 5 things you see, 4 you feel, 3 you hear. Then begin."
    ],
    overwhelmed: [
      "Do only ONE thing right now. Close all tabs, pick your most urgent task, and begin 🎯",
      "When everything feels urgent, nothing is. Write it all down, then pick just one.",
      "Overwhelm is your brain trying to do everything at once. Give it one job."
    ],
    focused: [
      "You're in the zone! 🎯 Batch your deep work now, save admin tasks for later.",
      "Protect this focus — turn off notifications and ride this wave.",
      "This is your peak state. Tackle your hardest task while you have this energy ⚡"
    ],
    normal: [
      "Solid day ahead 😐 Prioritise your top 3 tasks and check them off one by one.",
      "Normal is underrated — consistent days build the biggest results over time.",
      "Use this steady energy well. Plan first, then execute."
    ]
  },
  productivity: [
    "Try the 2-minute rule: if a task takes under 2 minutes, do it right now ⚡",
    "Work in 25-minute sprints with 5-minute breaks — your brain will thank you 🧠",
    "Start with your hardest task. Everything feels easier after.",
    "Block time for deep work — even 90 minutes of real focus beats a full day of distraction.",
    "Done is better than perfect. Ship the task, refine later."
  ],
  focus: [
    "Close unnecessary tabs. Every open tab is a cognitive distraction 🧹",
    "Put your phone face-down and set a 25-minute timer. Just start.",
    "The hardest part is starting. Once you begin, momentum carries you.",
    "Try working in complete silence for 15 minutes — you'll be surprised what you can do."
  ],
  motivation: [
    "You've already started — that's 90% of the battle. Keep going 💪",
    "Every expert was once a beginner. Today's effort is tomorrow's progress.",
    "Small wins add up. One task done beats zero every single time.",
    "You don't have to be great to start, but you have to start to be great."
  ],
  burnout: [
    "Burnout is real. Schedule a 15-minute break — no screens, just rest 🌿",
    "Doing less today means doing more tomorrow. Rest is a strategy, not laziness.",
    "Your output quality drops when you're burnt out. A break is the productive choice.",
    "Step outside for 5 minutes. Sunlight and fresh air reset your brain faster than coffee."
  ],
  stress: [
    "Managing stress starts with acknowledging it — good that you're aware 🌿",
    "Try box breathing: inhale 4 seconds, hold 4, exhale 4, hold 4. Repeat 3 times.",
    "Write down what's stressing you. Getting it out of your head and onto paper helps.",
    "Break the stressor into the smallest possible action you can take right now."
  ],
  greeting: [
    "Hey! 👋 I'm Flowra AI. Ask me about focus, stress, burnout, or staying motivated!",
    "Hello! Ready to help you have a productive day 🌊 What's on your mind?",
    "Hi there! Tell me how you're feeling or ask for productivity tips 💙"
  ],
  tasks: [
    "Prioritise by impact — ask 'which task moves the needle most?' and start there.",
    "If you have more than 3 priorities, you have no priorities. Pick your top 3.",
    "Break big tasks into subtasks under 30 minutes. Smaller = less resistance to starting."
  ],
  help: [
    "Here's what I can help with:\n• Focus & productivity tips\n• Managing stress or burnout\n• Staying motivated\n• Task prioritisation\n\nJust ask! 💙",
  ]
};

// Track last response index per category to avoid repetition
const lastIndex: Record<string, number> = {};

function pickResponse(key: string, arr: string[]): string {
  const prev = lastIndex[key] ?? -1;
  let next = Math.floor(Math.random() * arr.length);
  // avoid same response twice in a row
  if (arr.length > 1) {
    while (next === prev) next = Math.floor(Math.random() * arr.length);
  }
  lastIndex[key] = next;
  return arr[next];
}

export function getAIResponse(input: string): string {
  const msg = input.toLowerCase().trim();

  // Greetings
  if (/^(hi|hello|hey|sup|yo|howdy|greetings)/.test(msg)) {
    return pickResponse('greeting', responses.greeting);
  }

  // Help
  if (msg.includes('help') && msg.split(' ').length <= 3) {
    return pickResponse('help', responses.help);
  }

  // Mood keywords (check these before generic productivity)
  if (msg.includes('overwhelm')) return pickResponse('overwhelmed', responses.mood.overwhelmed);
  if (msg.includes('stressed') || msg.includes('stress') || msg.includes('managing stress') || msg.includes('anxiety')) {
    return pickResponse('stress', responses.stress);
  }
  if (msg.includes('tired') || msg.includes('exhausted') || msg.includes('fatigue') || msg.includes('sleepy')) {
    return pickResponse('tired', responses.mood.tired);
  }
  if (msg.includes('burnout') || msg.includes('burnt out') || msg.includes('burned out')) {
    return pickResponse('burnout', responses.burnout);
  }
  if (msg.includes('focused') || msg.includes('in the zone') || msg.includes('flow state')) {
    return pickResponse('focused', responses.mood.focused);
  }
  if (msg.includes('normal') || msg.includes('okay') || msg.includes('fine') || msg.includes('alright')) {
    return pickResponse('normal', responses.mood.normal);
  }

  // Motivation
  if (msg.includes('motivat') || msg.includes('give up') || msg.includes("can't") || msg.includes('cant') ||
      msg.includes('hard') || msg.includes('difficult') || msg.includes('struggling')) {
    return pickResponse('motivation', responses.motivation);
  }

  // Focus specifically
  if (msg.includes('focus') || msg.includes('distract') || msg.includes('concentrat')) {
    return pickResponse('focus', responses.focus);
  }

  // Productivity / tips
  if (msg.includes('productiv') || msg.includes('tip') || msg.includes('how') || msg.includes('efficient')) {
    return pickResponse('productivity', responses.productivity);
  }

  // Rest / break
  if (msg.includes('break') || msg.includes('rest') || msg.includes('relax') || msg.includes('pause')) {
    return pickResponse('burnout', responses.burnout);
  }

  // Tasks
  if (msg.includes('task') || msg.includes('priorit') || msg.includes('todo') || msg.includes('to-do')) {
    return pickResponse('tasks', responses.tasks);
  }

  // Default — varied
  const defaults = [
    "I'm here to help! Try asking about focus, stress, burnout, or motivation 💙",
    "Tell me more — are you feeling stressed, tired, or just need a productivity tip?",
    "Not sure I caught that. Ask me about managing tasks, staying focused, or beating burnout!"
  ];
  return pickResponse('default', defaults);
}
import { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles } from 'lucide-react';
import { getAIResponse } from '@/lib/ai-responses';

interface Message {
  role: 'user' | 'ai';
  text: string;
}

interface Props {
  open: boolean;
  onClose: () => void;
  initialMessage?: string | null;
}

export default function AIAssistant({ open, onClose, initialMessage }: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);
  const initialHandled = useRef(false);

  useEffect(() => {
    if (initialMessage && !initialHandled.current) {
      initialHandled.current = true;
      setMessages([{ role: 'ai', text: initialMessage }]);
    }
  }, [initialMessage]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', text: getAIResponse(userMsg) }]);
    }, 500);
  };

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 z-[80] md:hidden" style={{ backgroundColor: 'rgba(0,0,0,0.3)' }} onClick={onClose} />
      <div
        className="fixed top-0 right-0 h-full z-[90] flex flex-col w-full md:w-80"
        style={{ background: 'var(--bg-gradient)' }}
      >
        <div className="glass-card p-4 flex items-center justify-between" style={{ borderRadius: 0 }}>
          <div>
            <h3 className="font-semibold text-sm gradient-text">Flowra AI</h3>
            <p className="text-[10px]" style={{ color: 'var(--text-secondary)' }}>Always here for you</p>
          </div>
          <button onClick={onClose} className="hover-lift p-1"><X size={18} /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.length === 0 && (
            <div className="text-center py-8">
              <Sparkles size={32} className="mx-auto mb-2" style={{ color: '#7C6FF7' }} />
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>Ask me about focus, stress, or motivation!</p>
            </div>
          )}
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] px-4 py-2.5 text-sm ${m.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}`}>
                {m.text}
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>

        <div className="p-4">
          <div className="flex gap-2">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
              placeholder="Type a message..."
              className="flex-1 bg-transparent border rounded-xl px-4 py-2.5 text-sm outline-none"
              style={{ borderColor: 'var(--glass-border)', color: 'var(--text-primary)' }}
            />
            <button onClick={send} className="gradient-btn p-2.5" style={{ borderRadius: 12 }}>
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

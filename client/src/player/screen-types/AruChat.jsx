import { useState, useEffect, useRef } from 'react';
import { Bot, Send, ArrowRight, Loader2 } from 'lucide-react';
import { chatApi } from '../../api/chat.api.js';
import { useAuth } from '../../store/AuthContext.jsx';

export default function AruChat({ content, onComplete, lessonId }) {
  const { user } = useAuth();

  const raw = (user?.displayName || user?.username || 'friend').split('-')[0];
  const studentName = raw.charAt(0).toUpperCase() + raw.slice(1);

  const [messages, setMessages] = useState([
    { role: 'aru', text: content.opening_message },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [lessonComplete, setLessonComplete] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  async function send() {
    const text = input.trim();
    if (!text || loading) return;

    const next = [...messages, { role: 'student', text }];
    setMessages(next);
    setInput('');
    setLoading(true);

    try {
      const res = await chatApi.send(lessonId, next, studentName);
      setMessages(prev => [...prev, { role: 'aru', text: res.text }]);
      if (res.lessonComplete) setLessonComplete(true);
    } catch {
      setMessages(prev => [...prev, { role: 'aru', text: "Oops! I got a little confused. Can you say that again? 😅" }]);
    } finally {
      setLoading(false);
    }
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  }

  const canComplete = messages.filter(m => m.role === 'student').length >= 3 || lessonComplete;

  return (
    <div className="h-full flex">

      {/* LEFT — Aru avatar panel */}
      <div
        className="w-[38%] flex-shrink-0 flex flex-col items-center justify-center relative overflow-hidden px-6 gap-6"
        style={{ background: 'linear-gradient(160deg,#1e1b4b,#3730a3,#4f46e5)' }}
      >
        <div className="absolute w-64 h-64 rounded-full border border-white/5 -top-10 -right-10" />
        <div className="absolute w-48 h-48 rounded-full border border-white/8 -bottom-8 -left-8" />

        {/* Aru avatar */}
        <div className="relative z-10 flex flex-col items-center gap-4">
          <div className="w-28 h-28 rounded-full flex items-center justify-center shadow-2xl"
            style={{ background: 'rgba(255,255,255,0.15)', border: '3px solid rgba(255,255,255,0.2)' }}>
            <Bot size={56} color="white" />
          </div>
          <div className="text-center">
            <p className="text-white font-extrabold text-xl">Aru</p>
            <p className="text-indigo-300 text-sm font-medium">Your AI Learning Buddy</p>
          </div>
        </div>

        {/* Key concepts */}
        <div className="relative z-10 w-full space-y-2">
          {(content.key_concepts || []).map((concept, i) => (
            <div key={i} className="flex items-start gap-2 bg-white/10 rounded-xl px-3 py-2">
              <span className="text-indigo-300 font-extrabold text-xs mt-0.5">✦</span>
              <p className="text-white/80 text-xs font-medium leading-snug">{concept}</p>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT — chat panel */}
      <div className="flex-1 bg-white flex flex-col min-h-0">

        {/* Topic header */}
        <div className="flex-shrink-0 px-6 py-4 border-b border-slate-100">
          <p className="text-xs font-extrabold uppercase tracking-widest text-indigo-500 mb-0.5">Talking about</p>
          <p className="font-extrabold text-slate-800 text-base">{content.topic}</p>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3 min-h-0">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-3 ${msg.role === 'student' ? 'justify-end' : 'justify-start'}`}>
              {msg.role === 'aru' && (
                <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)' }}>
                  <Bot size={16} color="white" />
                </div>
              )}
              <div
                className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm font-medium leading-relaxed ${
                  msg.role === 'aru'
                    ? 'bg-indigo-50 text-slate-800 rounded-tl-sm'
                    : 'text-white rounded-tr-sm'
                }`}
                style={msg.role === 'student' ? { background: 'linear-gradient(135deg,#4f46e5,#7c3aed)' } : {}}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex gap-3 justify-start">
              <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)' }}>
                <Bot size={16} color="white" />
              </div>
              <div className="bg-indigo-50 px-4 py-3 rounded-2xl rounded-tl-sm flex items-center gap-1.5">
                <Loader2 size={14} className="animate-spin text-indigo-400" />
                <span className="text-indigo-400 text-sm font-medium">Aru is thinking…</span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input area */}
        <div className="flex-shrink-0 px-6 py-4 border-t border-slate-100 space-y-3">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              disabled={loading}
              placeholder="Type your answer here…"
              className="flex-1 px-4 py-3 rounded-2xl border-2 border-slate-200 focus:border-indigo-400 focus:outline-none text-sm font-medium text-slate-800 placeholder-slate-400 transition-colors"
            />
            <button
              onClick={send}
              disabled={!input.trim() || loading}
              className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all disabled:opacity-40"
              style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)' }}
            >
              <Send size={18} color="white" />
            </button>
          </div>

          {canComplete && (
            <button
              onClick={onComplete}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl font-extrabold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg"
              style={{ background: 'linear-gradient(135deg,#059669,#10b981)' }}
            >
              I'm ready for the quiz! <ArrowRight size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

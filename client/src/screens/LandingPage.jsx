import { useNavigate } from 'react-router-dom';
import { useAuth } from '../store/AuthContext.jsx';
import {
  Brain, Target, BarChart3, ClipboardCheck, Lock, Building2,
  Smartphone, Tv2, Bot, Sparkles, Rocket, Star, Lightbulb,
  LockOpen, ArrowRight, GraduationCap, Zap,
} from 'lucide-react';

const features = [
  { Icon: Brain,           title: 'Story-Based Learning',  desc: "Concepts taught through Aru's adventures — not definitions." },
  { Icon: Target,          title: 'Curriculum Aligned',     desc: 'Built for CBSE Grade 1 foundational AI literacy standards.' },
  { Icon: BarChart3,       title: 'Progress Tracking',      desc: 'Teachers see exactly where every student stands, in real time.' },
  { Icon: ClipboardCheck,  title: 'Adaptive Quizzes',       desc: 'Five-question quizzes with instant explanations on wrong answers.' },
  { Icon: Lock,            title: 'Sequential Flow',        desc: 'Locked lessons ensure mastery before moving forward.' },
  { Icon: Building2,       title: 'School Ready',           desc: 'Bulk student upload via CSV, auto-generated credentials, zero setup.' },
];

const lessons = [
  { n: 1, Icon: Smartphone, title: 'AI in My Daily Life',    desc: "Face unlock, voice assistants — through Aru's story.", unlocked: true  },
  { n: 2, Icon: Tv2,        title: 'Aru Sees Smart Things',  desc: 'Why apps recommend videos you like. AI learns from you.', unlocked: false },
  { n: 3, Icon: Brain,      title: 'Aru Learns Who Thinks',  desc: 'Humans think. Machines follow patterns. The big difference.', unlocked: false },
];

const FEATURE_COLORS = [
  { bg: '#ede9fe', icon: '#7c3aed' },
  { bg: '#fef3c7', icon: '#d97706' },
  { bg: '#d1fae5', icon: '#059669' },
  { bg: '#fce7f3', icon: '#db2777' },
  { bg: '#e0f2fe', icon: '#0284c7' },
  { bg: '#fef9c3', icon: '#ca8a04' },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const isStudent = isAuthenticated && user?.role === 'student';

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>

      {/* ── NAV ── */}
      <header className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)' }}>
              <Bot size={18} color="white" />
            </div>
            <span className="text-lg font-extrabold text-slate-900">LearnAI</span>
          </div>
          <div className="flex items-center gap-3">
            {isStudent ? (
              <button
                onClick={() => navigate('/classes')}
                className="flex items-center gap-2 text-sm font-extrabold text-white px-5 py-2.5 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
                style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)' }}
              >Go to Dashboard <ArrowRight size={15} /></button>
            ) : (
              <button
                onClick={() => navigate('/login')}
                className="flex items-center gap-2 text-sm font-extrabold text-white px-5 py-2.5 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
                style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)' }}
              >Student Login <ArrowRight size={15} /></button>
            )}
          </div>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="pt-28 pb-20 px-6 relative overflow-hidden"
        style={{ background: 'linear-gradient(160deg,#1e1b4b 0%,#3730a3 50%,#4f46e5 100%)' }}>

        {/* Background decoration — geometric only */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          <div className="absolute w-96 h-96 rounded-full border border-white/5 top-0 right-0 translate-x-1/3 -translate-y-1/3" />
          <div className="absolute w-64 h-64 rounded-full border border-white/8 bottom-0 left-0 -translate-x-1/4 translate-y-1/4" />
          <div className="absolute w-48 h-48 rounded-full border border-white/5 top-1/2 left-1/4" />
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">

            {/* Left — text */}
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold px-4 py-2 rounded-full mb-8 uppercase tracking-wider"
                style={{ background: 'rgba(255,255,255,0.12)', color: '#c4b5fd' }}>
                <Sparkles size={12} /> CBSE Foundational Level · Class 1
              </div>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
                Teaching AI to<br />
                <span style={{ color: '#a5b4fc' }}>Every Child</span>
              </h1>
              <p className="text-lg text-indigo-200 max-w-lg mb-10 leading-relaxed">
                LearnAI helps 6–7 year olds understand artificial intelligence through Aru's adventures — stories, visuals, and guided exploration.
              </p>
              <div className="flex items-center gap-4 flex-wrap justify-center lg:justify-start">
                {isStudent ? (
                  <button
                    onClick={() => navigate('/classes')}
                    className="flex items-center gap-2 px-8 py-4 font-extrabold text-base rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all text-indigo-900"
                    style={{ background: 'white' }}
                  >Go to Dashboard <ArrowRight size={18} /></button>
                ) : (
                  <button
                    onClick={() => navigate('/login')}
                    className="flex items-center gap-2 px-8 py-4 font-extrabold text-base rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all text-indigo-900"
                    style={{ background: 'white' }}
                  ><Rocket size={18} /> Start Learning</button>
                )}
              </div>
            </div>

            {/* Right — storybook app mockup */}
            <div className="flex-shrink-0 w-full lg:w-[420px]">
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                {/* Mockup header */}
                <div className="px-5 py-4 flex items-center gap-3" style={{ background: '#1e1b4b' }}>
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400 opacity-70" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400 opacity-70" />
                    <div className="w-3 h-3 rounded-full bg-green-400 opacity-70" />
                  </div>
                  <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="w-1/3 h-full bg-indigo-400 rounded-full" />
                  </div>
                  <span className="text-white/40 text-xs font-bold">1 / 3</span>
                </div>
                {/* Mockup storybook */}
                <div className="flex h-52">
                  <div className="w-2/5 flex items-center justify-center"
                    style={{ background: 'linear-gradient(160deg,#4f46e5,#7c3aed)' }}>
                    <GraduationCap size={64} color="rgba(255,255,255,0.9)" />
                  </div>
                  <div className="flex-1 bg-white flex flex-col justify-between px-5 py-4">
                    <p className="text-slate-800 font-bold text-sm leading-relaxed">
                      Aru picked up her phone and — <span className="text-indigo-600">WHOOSH</span> — it unlocked on its own!
                    </p>
                    <div className="bg-indigo-50 border-l-4 border-indigo-500 rounded-r-xl px-3 py-2 flex items-center gap-2">
                      <Lightbulb size={13} color="#4f46e5" />
                      <p className="text-indigo-700 font-extrabold text-xs">Face Unlock uses AI!</p>
                    </div>
                    <div className="flex justify-end">
                      <div className="flex items-center gap-1 px-4 py-1.5 rounded-xl text-white text-xs font-extrabold"
                        style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)' }}>
                        Tap <ArrowRight size={11} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-extrabold uppercase tracking-widest text-indigo-500 mb-3">Platform</p>
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Everything a school needs</h2>
            <p className="text-slate-500 text-lg max-w-xl mx-auto">One platform, from content delivery to progress tracking.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => {
              const c = FEATURE_COLORS[i % FEATURE_COLORS.length];
              return (
                <div key={f.title}
                  className="p-6 rounded-2xl border border-slate-100 hover:border-slate-200 hover:shadow-lg transition-all duration-200">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                    style={{ background: c.bg }}>
                    <f.Icon size={22} color={c.icon} />
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-base mb-2">{f.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── LESSONS PREVIEW ── */}
      <section className="py-24 px-6" style={{ background: '#f8f7ff' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-extrabold uppercase tracking-widest text-indigo-500 mb-3">Curriculum</p>
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Three lessons. One big idea.</h2>
            <p className="text-slate-500 text-lg">Each lesson builds on the last, ending with a 5-question quiz.</p>
          </div>

          <div className="space-y-4">
            {lessons.map(l => (
              <div key={l.n} className="flex items-stretch bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-all">
                {/* Colour strip */}
                <div
                  className="w-16 flex-shrink-0 flex flex-col items-center justify-center gap-1.5 py-5"
                  style={{ background: l.unlocked ? 'linear-gradient(160deg,#4f46e5,#7c3aed)' : '#f1f5f9' }}
                >
                  <l.Icon size={20} color={l.unlocked ? 'rgba(255,255,255,0.9)' : '#94a3b8'} />
                  <span className="text-xs font-extrabold" style={{ color: l.unlocked ? 'rgba(255,255,255,0.7)' : '#94a3b8' }}>{l.n}</span>
                </div>
                <div className="flex-1 px-6 py-4">
                  <p className="font-extrabold text-slate-900 text-base">{l.title}</p>
                  <p className="text-slate-500 text-sm mt-0.5">{l.desc}</p>
                </div>
                <div className="flex items-center pr-5">
                  <span
                    className="flex items-center gap-1.5 text-xs font-extrabold px-3 py-1.5 rounded-full"
                    style={l.unlocked
                      ? { background: '#dcfce7', color: '#15803d' }
                      : { background: '#f1f5f9', color: '#94a3b8' }}
                  >
                    {l.unlocked
                      ? <><LockOpen size={12} /> Unlocked</>
                      : <><Lock size={12} /> Locked</>}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg,#1e1b4b,#4f46e5)' }}>
        <div className="absolute inset-0 pointer-events-none select-none">
          <div className="absolute w-80 h-80 rounded-full border border-white/5 -top-20 -right-20" />
          <div className="absolute w-56 h-56 rounded-full border border-white/5 -bottom-10 -left-10" />
        </div>
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <h2 className="text-4xl font-extrabold text-white mb-4">Ready to get started?</h2>
          <p className="text-indigo-300 text-lg mb-10">Upload your class roster and your students are learning in minutes.</p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            {isStudent ? (
              <button
                onClick={() => navigate('/classes')}
                className="flex items-center gap-2 px-8 py-4 bg-white font-extrabold rounded-2xl hover:bg-indigo-50 transition-colors text-indigo-700 shadow-xl hover:-translate-y-0.5 hover:shadow-2xl"
              >Go to Dashboard <ArrowRight size={18} /></button>
            ) : (
              <button
                onClick={() => navigate('/login')}
                className="flex items-center gap-2 px-8 py-4 bg-white font-extrabold rounded-2xl hover:bg-indigo-50 transition-colors text-indigo-700 shadow-xl hover:-translate-y-0.5 hover:shadow-2xl"
              ><Zap size={18} /> Student Login</button>
            )}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-slate-900 py-8 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between text-slate-500 text-sm flex-wrap gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)' }}>
              <Bot size={14} color="white" />
            </div>
            <span className="font-extrabold text-slate-300">LearnAI</span>
            <span className="text-slate-600">· CBSE Class 1 Module v1.1</span>
          </div>
          <span>Built for early learners</span>
        </div>
      </footer>
    </div>
  );
}

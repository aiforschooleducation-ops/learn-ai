import { LogOut, X } from 'lucide-react';

export default function LogoutConfirmModal({ onConfirm, onCancel }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-6"
      style={{ background: 'rgba(15,10,40,0.55)', backdropFilter: 'blur(4px)' }}
    >
      <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-8 text-center relative">

        {/* Close */}
        <button
          onClick={onCancel}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
        >
          <X size={15} color="#64748b" />
        </button>

        {/* Icon */}
        <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5"
          style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)' }}>
          <LogOut size={34} color="white" />
        </div>

        <h2 className="text-2xl font-extrabold text-slate-900 mb-2">
          Leaving so soon? 🥺
        </h2>
        <p className="text-slate-500 text-base leading-relaxed mb-7">
          Aru will miss you! Are you sure you want to <span className="font-bold text-indigo-600">log out</span>?<br />
          Your progress is saved, so you can come back anytime!
        </p>

        <div className="flex flex-col gap-3">
          <button
            onClick={onConfirm}
            className="w-full py-3.5 rounded-2xl font-extrabold text-base text-white transition-all hover:-translate-y-0.5 hover:shadow-lg"
            style={{ background: 'linear-gradient(135deg,#4f46e5,#7c3aed)' }}
          >
            Bye bye! See you next time
          </button>
          <button
            onClick={onCancel}
            className="w-full py-3.5 rounded-2xl font-extrabold text-base text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
          >
            No wait, I want to keep learning!
          </button>
        </div>
      </div>
    </div>
  );
}

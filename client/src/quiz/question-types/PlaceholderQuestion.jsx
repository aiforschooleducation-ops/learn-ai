export default function PlaceholderQuestion({ question, onAnswer, selectedId }) {
  return (
    <div className="flex-1 flex flex-col gap-8">
      {/* Question */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm px-8 py-8 text-center">
        <p className="text-2xl font-bold text-slate-900 leading-snug">{question.prompt}</p>
      </div>

      {/* Options */}
      <div className="grid grid-cols-1 gap-3">
        {question.options.map(opt => {
          const selected = selectedId === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => onAnswer(opt.id)}
              className={`w-full text-left px-6 py-4 rounded-xl border-2 font-medium text-slate-800 transition-all duration-150 ${
                selected
                  ? 'border-brand-500 bg-brand-50 text-brand-800 shadow-sm shadow-brand-100'
                  : 'border-slate-200 bg-white hover:border-brand-300 hover:bg-brand-50/50'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-7 h-7 rounded-full border-2 flex items-center justify-center flex-shrink-0 text-xs font-bold transition-all ${selected ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-300 text-slate-400'}`}>
                  {opt.id.toUpperCase()}
                </div>
                <span>{opt.text}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

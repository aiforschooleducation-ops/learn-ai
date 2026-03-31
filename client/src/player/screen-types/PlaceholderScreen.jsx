import Button from '../../components/Button.jsx';

export default function PlaceholderScreen({ content, onComplete }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-8 py-12">
      {/* Aru avatar */}
      <div className="w-28 h-28 bg-brand-100 rounded-full flex items-center justify-center text-6xl shadow-inner">
        🤖
      </div>

      {/* Content bubble */}
      {content?.label && (
        <div className="max-w-md bg-white rounded-2xl border border-slate-100 shadow-sm px-8 py-6 text-center">
          <p className="text-slate-700 text-lg leading-relaxed font-medium">{content.label}</p>
        </div>
      )}

      <div className="w-full max-w-sm mt-4">
        <Button onClick={onComplete} fullWidth size="lg">
          Continue →
        </Button>
      </div>
    </div>
  );
}

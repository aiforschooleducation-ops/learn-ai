export default function ProgressBar({ current, total, label, color = 'brand' }) {
  const pct = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0;
  return (
    <div className="flex items-center gap-3 w-full">
      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-brand-600 rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      {label && <span className="text-xs text-slate-500 whitespace-nowrap tabular-nums">{label}</span>}
    </div>
  );
}

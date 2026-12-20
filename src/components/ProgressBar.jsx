export default function ProgressBar({ done, total }) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  return (
    <div>
      <div className="mb-1 flex justify-between text-sm">
        <span>{done} of {total} submitted</span>
        <span>{pct}%</span>
      </div>
      <div className="h-2.5 rounded bg-slate-200 dark:bg-slate-700" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded bg-emerald-500 transition-all duration-500" style={{ width: pct + '%' }} />
      </div>
    </div>
  );
}

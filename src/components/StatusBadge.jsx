export default function StatusBadge({ submitted, overdue }) {
  const style = submitted
    ? 'bg-emerald-100 text-emerald-700'
    : overdue ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700';
  const label = submitted ? 'Submitted' : overdue ? 'Overdue' : 'Not submitted';
  return <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${style}`}>{label}</span>;
}

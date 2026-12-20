import StatusBadge from '../StatusBadge';

export default function AssignmentCard({ a, submitted, overdue, onSubmitClick }) {
  return (
    <article className={`card fade-in ${overdue ? 'border-red-400' : ''}`}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h3 className="font-semibold">{a.title}</h3>
        <StatusBadge submitted={submitted} overdue={overdue} />
      </div>
      <p className="my-2 text-sm text-slate-600 dark:text-slate-300">{a.description}</p>
      <p className={`text-sm ${overdue ? 'font-medium text-red-600' : 'text-slate-500'}`}>Due: {a.dueDate}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <a href={a.driveLink} target="_blank" rel="noreferrer" className="btn-ghost">Open Drive link ↗</a>
        {!submitted && <button className="btn-primary" onClick={onSubmitClick}>Yes, I have submitted</button>}
      </div>
    </article>
  );
}

import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import AssignmentCard from './AssignmentCard';
import ProgressBar from '../ProgressBar';
import ConfirmModal from '../ConfirmModal';
import EmptyState from '../EmptyState';

const today = () => new Date().toISOString().slice(0, 10);

export default function StudentDashboard() {
  const { user, assignments, isSubmitted, submit } = useApp();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('asc');
  const [pending, setPending] = useState(null); // assignment waiting for final confirmation

  // Each student sees only assignments assigned to them
  const mine = assignments.filter((a) => a.assignedTo.includes(user.id));
  const done = mine.filter((a) => isSubmitted(a.id, user.id)).length;

  const visible = mine
    .filter((a) => a.title.toLowerCase().includes(search.toLowerCase()))
    .filter((a) => {
      const s = isSubmitted(a.id, user.id);
      return filter === 'all' || (filter === 'submitted' ? s : !s);
    })
    .sort((x, y) => (sort === 'asc' ? x.dueDate.localeCompare(y.dueDate) : y.dueDate.localeCompare(x.dueDate)));

  return (
    <div className="space-y-4">
      <div className="card"><ProgressBar done={done} total={mine.length} /></div>

      <div className="grid gap-2 sm:grid-cols-3">
        <input className="input" placeholder="Search title..." aria-label="Search assignments" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="input" aria-label="Filter by status" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option><option value="pending">Not submitted</option><option value="submitted">Submitted</option>
        </select>
        <select className="input" aria-label="Sort by due date" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="asc">Due date: earliest first</option><option value="desc">Due date: latest first</option>
        </select>
      </div>

      {visible.length === 0 ? (
        <EmptyState text={mine.length ? 'No assignments match your filters.' : 'No assignments assigned to you yet.'} />
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {visible.map((a) => {
            const s = isSubmitted(a.id, user.id);
            return <AssignmentCard key={a.id} a={a} submitted={s} overdue={!s && a.dueDate < today()} onSubmitClick={() => setPending(a)} />;
          })}
        </div>
      )}

      {pending && (
        <ConfirmModal
          title="Final confirmation"
          message={`Are you sure you have submitted "${pending.title}"? This cannot be undone.`}
          confirmText="Confirm submission"
          onCancel={() => setPending(null)}
          onConfirm={() => { submit(pending.id, user.id); setPending(null); }}
        />
      )}
    </div>
  );
}

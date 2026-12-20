import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import AssignmentForm from './AssignmentForm';
import ProgressBar from '../ProgressBar';
import StatusBadge from '../StatusBadge';
import ConfirmModal from '../ConfirmModal';
import EmptyState from '../EmptyState';

export default function AdminDashboard() {
  const { user, assignments, students, isSubmitted, deleteAssignment } = useApp();
  const [form, setForm] = useState(null);       // null = closed, {} = create, assignment = edit
  const [toDelete, setToDelete] = useState(null);

  // Admins only see assignments they created
  const mine = assignments.filter((a) => a.createdBy === user.id);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">My assignments</h1>
        <button className="btn-primary" onClick={() => setForm({})}>+ New assignment</button>
      </div>

      {mine.length === 0 ? (
        <EmptyState text="You haven't created any assignments yet." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {mine.map((a) => {
            const assigned = students.filter((s) => a.assignedTo.includes(s.id));
            const done = assigned.filter((s) => isSubmitted(a.id, s.id)).length;
            return (
              <article key={a.id} className="card fade-in space-y-3">
                <div>
                  <h2 className="font-semibold">{a.title}</h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{a.description}</p>
                  <p className="text-sm text-slate-500">Due: {a.dueDate}</p>
                </div>
                <ProgressBar done={done} total={assigned.length} />
                <ul className="divide-y divide-slate-200 text-sm dark:divide-slate-700">
                  {assigned.map((s) => (
                    <li key={s.id} className="flex items-center justify-between py-1.5">
                      {s.name}<StatusBadge submitted={isSubmitted(a.id, s.id)} />
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  <a href={a.driveLink} target="_blank" rel="noreferrer" className="btn-ghost">Drive link ↗</a>
                  <button className="btn-ghost" onClick={() => setForm(a)}>Edit</button>
                  <button className="btn-danger" onClick={() => setToDelete(a)}>Delete</button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {form && <AssignmentForm initial={form.id ? form : null} onClose={() => setForm(null)} />}
      {toDelete && (
        <ConfirmModal
          title="Delete assignment?" danger confirmText="Delete"
          message={`"${toDelete.title}" and all its submissions will be removed.`}
          onCancel={() => setToDelete(null)}
          onConfirm={() => { deleteAssignment(toDelete.id); setToDelete(null); }}
        />
      )}
    </div>
  );
}

import { useState } from 'react';
import { useApp } from '../../context/AppContext';

export default function AssignmentForm({ initial, onClose }) {
  const { students, user, saveAssignment } = useApp();
  const editing = !!initial;
  const [f, setF] = useState({
    title: initial?.title || '',
    description: initial?.description || '',
    dueDate: initial?.dueDate || '',
    driveLink: initial?.driveLink || '',
    all: initial ? initial.assignedTo.length === students.length : true,
    selected: initial?.assignedTo || [],
  });
  const [errors, setErrors] = useState({});
  const set = (k, v) => setF((p) => ({ ...p, [k]: v }));
  const toggle = (id) => set('selected', f.selected.includes(id) ? f.selected.filter((x) => x !== id) : [...f.selected, id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = {};
    if (!f.title.trim()) err.title = 'Title is required';
    if (!f.dueDate) err.dueDate = 'Due date is required';
    if (!/^https?:\/\//.test(f.driveLink)) err.driveLink = 'Enter a valid link starting with http(s)://';
    if (!f.all && f.selected.length === 0) err.students = 'Select at least one student';
    setErrors(err);
    if (Object.keys(err).length) return;
    saveAssignment({
      ...(editing && { id: initial.id }),
      title: f.title.trim(), description: f.description.trim(), dueDate: f.dueDate, driveLink: f.driveLink.trim(),
      createdBy: user.id,
      assignedTo: f.all ? students.map((s) => s.id) : f.selected,
    });
    onClose();
  };
  const Err = ({ k }) => errors[k] && <p className="mt-1 text-xs text-red-600" role="alert">{errors[k]}</p>;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
      <form onSubmit={handleSubmit} role="dialog" aria-modal="true" aria-label="Assignment form" className="card fade-in w-full max-w-lg space-y-3">
        <h2 className="text-lg font-semibold">{editing ? 'Edit' : 'Create'} assignment</h2>
        <div><label className="text-sm" htmlFor="t">Title</label><input id="t" className="input" value={f.title} onChange={(e) => set('title', e.target.value)} /><Err k="title" /></div>
        <div><label className="text-sm" htmlFor="d">Description</label><textarea id="d" rows="3" className="input" value={f.description} onChange={(e) => set('description', e.target.value)} /></div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div><label className="text-sm" htmlFor="dd">Due date</label><input id="dd" type="date" className="input" value={f.dueDate} onChange={(e) => set('dueDate', e.target.value)} /><Err k="dueDate" /></div>
          <div><label className="text-sm" htmlFor="l">Drive link</label><input id="l" className="input" placeholder="https://drive.google.com/..." value={f.driveLink} onChange={(e) => set('driveLink', e.target.value)} /><Err k="driveLink" /></div>
        </div>
        <fieldset>
          <legend className="text-sm font-medium">Assign to</legend>
          <label className="mt-1 flex items-center gap-2 text-sm"><input type="checkbox" checked={f.all} onChange={(e) => set('all', e.target.checked)} /> All students</label>
          {!f.all && (
            <div className="mt-1 grid grid-cols-2 gap-1">
              {students.map((s) => (
                <label key={s.id} className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={f.selected.includes(s.id)} onChange={() => toggle(s.id)} /> {s.name}
                </label>
              ))}
            </div>
          )}
          <Err k="students" />
        </fieldset>
        <div className="flex justify-end gap-2">
          <button type="button" className="btn-ghost" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn-primary">Save</button>
        </div>
      </form>
    </div>
  );
}

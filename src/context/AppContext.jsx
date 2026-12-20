import { createContext, useContext, useEffect, useState } from 'react';
import { USERS, ASSIGNMENTS, SUBMISSIONS } from '../data/seed';

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

const KEY = 'joineazy-dashboard-v1';
const DEFAULTS = { assignments: ASSIGNMENTS, submissions: SUBMISSIONS, userId: null, dark: false };

// Read saved data; if it is broken, fall back to defaults and report an error
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return { data: raw ? JSON.parse(raw) : DEFAULTS, error: null };
  } catch {
    return { data: DEFAULTS, error: 'Saved data was corrupted, so it was reset.' };
  }
}

export function AppProvider({ children }) {
  const [init] = useState(load);
  const [data, setData] = useState(init.data);
  const [error, setError] = useState(init.error);
  const [loading, setLoading] = useState(true);

  // Fake loading delay to show a loading state
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  // Save to localStorage on every change + apply dark mode
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(data)); }
    catch { setError('Could not save your data.'); }
    document.documentElement.classList.toggle('dark', data.dark);
  }, [data]);

  const patch = (p) => setData((d) => ({ ...d, ...p }));

  const value = {
    loading, error, dismissError: () => setError(null),
    users: USERS,
    students: USERS.filter((u) => u.role === 'student'),
    user: USERS.find((u) => u.id === data.userId) || null,
    assignments: data.assignments,
    submissions: data.submissions,
    dark: data.dark,
    login: (id) => patch({ userId: id }),
    logout: () => patch({ userId: null }),
    toggleDark: () => patch({ dark: !data.dark }),
    isSubmitted: (aid, sid) => data.submissions.includes(`${aid}:${sid}`),
    submit: (aid, sid) =>
      setData((d) => ({ ...d, submissions: [...new Set([...d.submissions, `${aid}:${sid}`])] })),
    saveAssignment: (a) =>
      setData((d) => ({
        ...d,
        assignments: a.id
          ? d.assignments.map((x) => (x.id === a.id ? { ...x, ...a } : x))
          : [...d.assignments, { ...a, id: 'as' + Date.now() }],
      })),
    deleteAssignment: (id) =>
      setData((d) => ({
        ...d,
        assignments: d.assignments.filter((a) => a.id !== id),
        submissions: d.submissions.filter((s) => !s.startsWith(id + ':')),
      })),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

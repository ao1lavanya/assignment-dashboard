import { useApp } from '../context/AppContext';

export default function Header() {
  const { user, logout, dark, toggleDark } = useApp();
  return (
    <header className="border-b border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 p-4">
        <div>
          <p className="font-semibold">{user.name}</p>
          <span className="rounded bg-indigo-100 px-2 py-0.5 text-xs capitalize text-indigo-700">{user.role}</span>
        </div>
        <div className="flex gap-2">
          <button className="btn-ghost" onClick={toggleDark} aria-label="Toggle dark mode">{dark ? '☀️ Light' : '🌙 Dark'}</button>
          <button className="btn-ghost" onClick={logout}>Logout</button>
        </div>
      </div>
    </header>
  );
}

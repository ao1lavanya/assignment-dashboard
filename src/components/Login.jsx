import { useApp } from '../context/AppContext';

export default function Login() {
  const { users, login } = useApp();
  const group = (role) => users.filter((u) => u.role === role);
  return (
    <div className="mx-auto max-w-md p-6 fade-in">
      <h1 className="mb-1 mt-10 text-2xl font-bold">Assignment & Review Dashboard</h1>
      <p className="mb-6 text-sm text-slate-500">Mock login: pick a user to continue.</p>
      {['admin', 'student'].map((role) => (
        <section key={role} className="mb-5">
          <h2 className="mb-2 text-sm font-semibold uppercase text-slate-500">
            {role === 'admin' ? 'Admins (Professors)' : 'Students'}
          </h2>
          <div className="grid gap-2">
            {group(role).map((u) => (
              <button key={u.id} onClick={() => login(u.id)} className="card text-left hover:border-indigo-500">
                {u.name}
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

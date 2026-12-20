import { useApp } from './context/AppContext';
import Login from './components/Login';
import Header from './components/Header';
import StudentDashboard from './components/student/StudentDashboard';
import AdminDashboard from './components/admin/AdminDashboard';

export default function App() {
  const { user, loading, error, dismissError } = useApp();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center" role="status">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
        <span className="sr-only">Loading...</span>
      </div>
    );
  }
  return (
    <>
      {error && (
        <div role="alert" className="flex items-center justify-between bg-red-100 px-4 py-2 text-sm text-red-800">
          {error}
          <button onClick={dismissError} className="font-bold" aria-label="Dismiss error">✕</button>
        </div>
      )}
      {!user ? (
        <Login />
      ) : (
        <>
          <Header />
          <main className="mx-auto max-w-5xl p-4">
            {user.role === 'student' ? <StudentDashboard /> : <AdminDashboard />}
          </main>
        </>
      )}
    </>
  );
}

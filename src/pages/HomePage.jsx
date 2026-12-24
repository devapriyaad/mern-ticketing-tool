
import { useNavigate } from 'react-router-dom';

function HomePage() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-8 py-4">
        <h1 className="text-xl font-bold text-blue-600">
          Ticketing Tool
        </h1>

        <button
          onClick={handleLogout}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
        >
          Logout
        </button>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-8 py-12">
        <h2 className="text-3xl font-bold text-slate-900">
          Welcome back{user?.name ? `, ${user.name}` : ''}!
        </h2>

        <p className="mt-2 text-slate-500">
          Manage and track your support tickets here.
        </p>

        {/* Dashboard Cards */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: 'Total Tickets', count: '0' },
            { title: 'Open Tickets', count: '0' },
            { title: 'Resolved Tickets', count: '0' },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <p className="text-sm text-slate-500">
                {item.title}
              </p>

              <p className="mt-3 text-3xl font-bold text-slate-900">
                {item.count}
              </p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default HomePage;

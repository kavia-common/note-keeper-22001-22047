import { component$, useContext, $ } from '@builder.io/qwik';
import { Link } from '@builder.io/qwik-city';
import { AppContext } from '~/context/notes-context';

export const Sidebar = component$(() => {
  const store = useContext(AppContext);

  const handleLogout = $(() => {
    store.user = null;
    store.isAuthenticated = false;
  });

  return (
    <div class="w-64 bg-surface shadow-md flex flex-col">
      <div class="p-4">
        <h2 class="text-2xl font-bold text-primary">Notes</h2>
      </div>
      <div class="p-4 mt-4">
        <input
          type="search"
          placeholder="Search notes..."
          class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
      <nav class="mt-5 flex-1">
        <Link
          href="/"
          class="block py-2.5 px-4 rounded transition duration-200 hover:bg-blue-500/10 hover:text-primary"
        >
          All Notes
        </Link>
      </nav>
      <div class="p-4">
        {store.isAuthenticated ? (
          <button
            onClick$={handleLogout}
            class="w-full px-4 py-2 text-sm font-medium text-white bg-error border border-transparent rounded-md shadow-sm hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-error"
          >
            Logout
          </button>
        ) : (
          <div class="space-y-2">
            <Link
              href="/login"
              class="block w-full px-4 py-2 text-center text-sm font-medium text-white bg-primary border border-transparent rounded-md shadow-sm hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
            >
              Login
            </Link>
            <Link
              href="/signup"
              class="block w-full px-4 py-2 text-center text-sm font-medium text-primary bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
            >
              Sign up
            </Link>
          </div>
        )}
      </div>
    </div>
  );
});

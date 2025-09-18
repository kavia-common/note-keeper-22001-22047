import { component$, useStore, $, useContext } from '@builder.io/qwik';
import { type DocumentHead, Link, useNavigate } from '@builder.io/qwik-city';
import { AppContext } from '~/context/notes-context';
import { signup } from '~/api';

export default component$(() => {
    const store = useContext(AppContext);
    const state = useStore({
        email: '',
        password: '',
    });
    const nav = useNavigate();

    const handleSignup = $(async () => {
        store.isLoading = true;
        try {
            const { user } = await signup({ email: state.email, password: state.password });
            store.user = user;
            store.isAuthenticated = true;
            await nav('/');
        } catch (err: any) {
            store.error = err.message;
        } finally {
            store.isLoading = false;
        }
    });

    return (
        <div class="flex items-center justify-center min-h-screen bg-gray-100">
            <div class="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
                <h2 class="text-2xl font-bold text-center text-gray-900">Sign up</h2>
                <form preventdefault:submit onSubmit$={handleSignup} class="space-y-6">
                    <div>
                        <label for="email" class="block text-sm font-medium text-gray-700">
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            value={state.email}
                            onInput$={(e) => (state.email = (e.target as HTMLInputElement).value)}
                            class="block w-full px-3 py-2 mt-1 text-gray-900 placeholder-gray-500 border border-gray-300 rounded-md appearance-none focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                            placeholder="you@example.com"
                        />
                    </div>
                    <div>
                        <label for="password" class="block text-sm font-medium text-gray-700">
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            value={state.password}
                            onInput$={(e) => (state.password = (e.target as HTMLInputElement).value)}
                            class="block w-full px-3 py-2 mt-1 text-gray-900 placeholder-gray-500 border border-gray-300 rounded-md appearance-none focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                            placeholder="••••••••"
                        />
                    </div>
                    <button
                        type="submit"
                        class="w-full px-4 py-2 text-sm font-medium text-white bg-primary border border-transparent rounded-md shadow-sm hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                    >
                        {store.isLoading ? 'Signing up...' : 'Sign up'}
                    </button>
                    {store.error && <p class="text-sm text-red-600">{store.error}</p>}
                </form>
                <p class="text-sm text-center text-gray-600">
                    Already have an account?{' '}
                    <Link href="/login" class="font-medium text-primary hover:underline">
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
});

export const head: DocumentHead = {
    title: 'Sign Up',
};

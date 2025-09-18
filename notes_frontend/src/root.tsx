import { component$, useStore, useContextProvider } from '@builder.io/qwik';
import {
  QwikCityProvider,
  RouterOutlet,
  ServiceWorkerRegister,
} from '@builder.io/qwik-city';
import { RouterHead } from './components/router-head/router-head';
import { AppContext, type AppState } from './context/notes-context';

import './global.css';

export default component$(() => {
  const store = useStore<AppState>({
    notes: [],
    isLoading: false,
    error: null,
    user: null,
    isAuthenticated: false,
  });

  useContextProvider(AppContext, store);

  return (
    <QwikCityProvider>
      <head>
        <meta charSet="utf-8" />
        <link rel="manifest" href="/manifest.json" />
        <RouterHead />
        <ServiceWorkerRegister />
      </head>
      <body lang="en">
        <RouterOutlet />
      </body>
    </QwikCityProvider>
  );
});

import { component$ } from '@builder.io/qwik';

export const Header = component$(() => {
  return (
    <header class="bg-surface shadow-sm">
      <div class="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
        <h1 class="text-3xl font-bold text-text-primary">Note Keeper</h1>
      </div>
    </header>
  );
});

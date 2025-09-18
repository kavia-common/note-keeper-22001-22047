import { component$, useStore, $, type PropFunction } from '@builder.io/qwik';
import type { Note } from '~/types';

interface NoteFormProps {
  note?: Note;
  onSubmit$: PropFunction<(data: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => void>;
}

export const NoteForm = component$<NoteFormProps>(({ note, onSubmit$ }) => {
  const formState = useStore({
    title: note?.title || '',
    content: note?.content || '',
  });

  const handleSubmit = $(() => {
    onSubmit$(formState);
  });

  return (
    <form
      preventdefault:submit
      onSubmit$={handleSubmit}
      class="space-y-4"
    >
      <div>
        <label for="title" class="block text-sm font-medium text-gray-700">
          Title
        </label>
        <input
          type="text"
          id="title"
          value={formState.title}
          onInput$={(e) => (formState.title = (e.target as HTMLInputElement).value)}
          class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
        />
      </div>
      <div>
        <label for="content" class="block text-sm font-medium text-gray-700">
          Content
        </label>
        <textarea
          id="content"
          rows={4}
          value={formState.content}
          onInput$={(e) => (formState.content = (e.target as HTMLTextAreaElement).value)}
          class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
        />
      </div>
      <div class="flex justify-end">
        <button
          type="submit"
          class="px-4 py-2 bg-primary text-white rounded-lg shadow-md hover:bg-blue-600 transition-colors"
        >
          {note ? 'Update' : 'Create'}
        </button>
      </div>
    </form>
  );
});

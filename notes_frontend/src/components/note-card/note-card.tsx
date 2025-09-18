import { component$, useContext, type PropFunction, $ } from '@builder.io/qwik';
import { AppContext } from '~/context/notes-context';
import { deleteNote } from '~/api';
import type { Note } from '~/types';

interface NoteCardProps {
  note: Note;
  onEdit$: PropFunction<(note: Note) => void>;
}

export const NoteCard = component$<NoteCardProps>(({ note, onEdit$ }) => {
  const store = useContext(AppContext);

  const handleDelete = $(async () => {
    store.isLoading = true;
    try {
      await deleteNote(note.id);
      store.notes = store.notes.filter((n) => n.id !== note.id);
    } catch (err: any) {
      store.error = err.message;
    } finally {
      store.isLoading = false;
    }
  });

  return (
    <div class="bg-surface rounded-lg shadow-md p-4 flex flex-col justify-between">
      <div>
        <h3 class="text-lg font-bold text-text-primary">{note.title}</h3>
        <p class="mt-2 text-gray-600">{note.content}</p>
      </div>
      <div class="mt-4 flex justify-end space-x-2">
        <button
          onClick$={() => onEdit$(note)}
          class="px-3 py-1 bg-secondary text-white rounded-md hover:bg-amber-500 transition-colors"
        >
          Edit
        </button>
        <button
          onClick$={handleDelete}
          class="px-3 py-1 bg-error text-white rounded-md hover:bg-red-600 transition-colors"
        >
          Delete
        </button>
      </div>
    </div>
  );
});

import { component$, useStore, useVisibleTask$, $, useContext } from '@builder.io/qwik';
import { type DocumentHead } from '@builder.io/qwik-city';
import { AppContext } from '~/context/notes-context';
import { Modal } from '~/components/modal/modal';
import { NoteCard } from '~/components/note-card/note-card';
import { NoteForm } from '~/components/note-form/note-form';
import { addNote, fetchNotes, updateNote } from '~/api';
import type { Note } from '~/types';

export default component$(() => {
  const store = useContext(AppContext);
  const showModal = useStore({ value: false });
  const editingNote = useStore<{ note: Note | undefined }>({ note: undefined });

  useVisibleTask$(async () => {
    store.isLoading = true;
    try {
      store.notes = await fetchNotes();
    } catch (err: any) {
      store.error = err.message;
    } finally {
      store.isLoading = false;
    }
  });

  const handleCreateNote = $(() => {
    editingNote.note = undefined;
    showModal.value = true;
  });

  const handleEditNote = $((note: Note) => {
    editingNote.note = note;
    showModal.value = true;
  });

  const handleCloseModal = $(() => {
    showModal.value = false;
  });

  const handleSubmit = $(async (data: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => {
    store.isLoading = true;
    try {
      if (editingNote.note) {
        const updated = await updateNote({ ...editingNote.note, ...data });
        const index = store.notes.findIndex((n) => n.id === updated.id);
        if (index !== -1) {
          store.notes[index] = updated;
        }
      } else {
        const added = await addNote(data);
        store.notes.push(added);
      }
      showModal.value = false;
    } catch (err: any) {
      store.error = err.message;
    } finally {
      store.isLoading = false;
    }
  });


  return (
    <div>
      <div class="mb-4">
        <button
          onClick$={handleCreateNote}
          class="px-4 py-2 bg-primary text-white rounded-lg shadow-md hover:bg-blue-600 transition-colors"
        >
          Create Note
        </button>
      </div>

      {store.isLoading && <p>Loading notes...</p>}
      {store.error && <p class="text-error">{store.error}</p>}

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {store.notes.map((note) => (
          <NoteCard key={note.id} note={note} onEdit$={handleEditNote} />
        ))}
      </div>

      {showModal.value && (
        <Modal onClose$={handleCloseModal}>
          <NoteForm note={editingNote.note} onSubmit$={handleSubmit} />
        </Modal>
      )}
    </div>
  );
});

export const head: DocumentHead = {
  title: 'Note Keeper',
  meta: [
    {
      name: 'description',
      content: 'A simple note-taking app built with Qwik.',
    },
  ],
};

import { component$, Slot, type PropFunction } from '@builder.io/qwik';

interface ModalProps {
  onClose$: PropFunction<() => void>;
}

export const Modal = component$<ModalProps>(({ onClose$ }) => {
  return (
    <div class="fixed inset-0 bg-black/30 flex items-center justify-center">
      <div class="bg-surface rounded-lg shadow-xl p-6 w-full max-w-md">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-2xl font-bold text-text-primary">Note</h2>
          <button onClick$={onClose$} class="text-gray-500 hover:text-gray-800">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <Slot />
      </div>
    </div>
  );
});

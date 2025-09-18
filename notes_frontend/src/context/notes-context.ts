import { createContextId } from '@builder.io/qwik';
import type { Note, User } from '~/types';

export interface AppState {
  notes: Note[];
  isLoading: boolean;
  error: string | null;
  user: User | null;
  isAuthenticated: boolean;
}

export const AppContext = createContextId<AppState>('app.context');

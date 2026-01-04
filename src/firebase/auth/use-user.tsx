'use client';
import { User } from 'firebase/auth';

export interface UserHookResult {
  user: User | null;
  isUserLoading: boolean;
  userError: Error | null;
}

export const useUser = (): UserHookResult => {
  // Return a static state where the user is always null and loading is false.
  // This eliminates any difference between server and client rendering for auth state.
  return { user: null, isUserLoading: false, userError: null };
};

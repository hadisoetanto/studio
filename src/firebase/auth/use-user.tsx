
'use client';

import { User } from 'firebase/auth';

export interface UserHookResult {
  user: User | null;
  isUserLoading: boolean;
  userError: Error | null;
}

export const useUser = (): UserHookResult => {
  // Always return a non-authenticated state as login is disabled.
  return { user: null, isUserLoading: false, userError: null };
};

'use client';

import { useState, useEffect, useContext } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { FirebaseContext } from '@/firebase/provider';

export interface UserHookResult {
  user: User | null;
  isUserLoading: boolean;
  userError: Error | null;
}

export const useUser = (): UserHookResult => {
  const context = useContext(FirebaseContext);
  
  if (context === undefined) {
    // This case should ideally be caught by useFirebase hook, but as a fallback.
    throw new Error('useUser must be used within a FirebaseProvider.');
  }

  const { auth } = context;
  const [user, setUser] = useState<User | null>(null);
  const [isUserLoading, setIsUserLoading] = useState(true);
  const [userError, setUserError] = useState<Error | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // This ensures this effect only runs on the client.
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient || !auth) {
      // Don't run auth logic on the server or if auth service is not ready.
      // Set loading to false if auth is not available, as there's nothing to load.
      if (!auth) setIsUserLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(
      auth,
      (user) => {
        setUser(user);
        setIsUserLoading(false);
      },
      (error) => {
        setUserError(error);
        setIsUserLoading(false);
      }
    );

    return () => unsubscribe();
  }, [auth, isClient]);

  // On the server, and during initial client render before the effect runs,
  // always return a consistent "loading" state.
  if (!isClient) {
    return { user: null, isUserLoading: true, userError: null };
  }

  return { user, isUserLoading, userError };
};

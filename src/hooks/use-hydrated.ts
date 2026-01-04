'use client';

import { useState, useEffect } from 'react';

/**
 * A custom hook that returns `true` only after the component has mounted on the client.
 * This is useful for preventing hydration mismatches when rendering content that
 * should only be visible on the client (e.g., UI that depends on window, localStorage, or other browser-only APIs).
 *
 * @returns {boolean} `true` if the component is hydrated, otherwise `false`.
 */
export function useHydrated() {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  return isHydrated;
}

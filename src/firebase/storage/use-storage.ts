'use client';

import { useState } from 'react';
import { useFirebase } from '@/firebase/provider';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export function useStorage() {
  const { storage } = useFirebase();
  const [error, setError] = useState<Error | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const uploadFile = async (file: File, path: string): Promise<string> => {
    if (!storage) {
      const err = new Error("Firebase Storage is not initialized.");
      setError(err);
      throw err;
    }
    
    setError(null);
    setIsUploading(true);

    try {
      const storageRef = ref(storage, path);
      const snapshot = await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(snapshot.ref);
      return downloadURL;
    } catch (e: any) {
      setError(e);
      throw e;
    } finally {
      setIsUploading(false);
    }
  };

  return { uploadFile, error, isUploading };
}

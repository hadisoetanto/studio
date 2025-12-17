'use client';

import { useState } from 'react';
import { useFirebase } from '@/firebase/provider';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export function useStorage() {
  const { storage } = useFirebase();
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const uploadFile = async (file: File, path: string): Promise<string> => {
    if (!storage) {
      throw new Error("Firebase Storage is not initialized.");
    }
    
    setIsUploading(true);
    setError(null);

    try {
      const storageRef = ref(storage, path);
      const snapshot = await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(snapshot.ref);
      setIsUploading(false);
      return downloadURL;
    } catch (e: any) {
      setError(e);
      setIsUploading(false);
      throw e;
    }
  };

  return { uploadFile, isUploading, error };
}

    
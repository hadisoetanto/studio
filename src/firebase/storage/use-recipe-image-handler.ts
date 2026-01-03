'use client';

import { useState } from 'react';
import { useFirebase } from '@/firebase/provider';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export function useRecipeImageHandler() {
  const { storage } = useFirebase();
  const [error, setError] = useState<Error | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  
  /**
   * Uploads a file to a specified path in Firebase Storage.
   * @param file The file to upload.
   * @param path The path in storage to upload the file to.
   * @returns A promise that resolves with the public download URL of the uploaded file.
   */
  const uploadFile = (file: File, path: string): Promise<string> => {
    return new Promise(async (resolve, reject) => {
      if (!storage) {
        const err = new Error("Firebase Storage is not initialized.");
        setError(err);
        reject(err);
        return;
      }
      
      setError(null);
      setIsUploading(true);

      try {
        const storageRef = ref(storage, path);
        const snapshot = await uploadBytes(storageRef, file);
        const downloadURL = await getDownloadURL(snapshot.ref);
        resolve(downloadURL);
      } catch (e: any) {
        setError(e);
        reject(e);
      } finally {
        setIsUploading(false);
      }
    });
  };

  /**
   * Handles uploading a recipe image.
   * @param newImageFile The new image file to upload.
   * @param recipeId The ID of the recipe, used to create a predictable storage path.
   * @returns The public URL of the newly uploaded image.
   */
  const handleImageUpdate = (newImageFile: File, recipeId: string): Promise<string> => {
    const fileExtension = newImageFile.name.split('.').pop() || 'jpg';
    const imagePath = `recipes/${recipeId}/${Date.now()}.${fileExtension}`;
    return uploadFile(newImageFile, imagePath);
  };

  return { handleImageUpdate, error, isUploading };
}

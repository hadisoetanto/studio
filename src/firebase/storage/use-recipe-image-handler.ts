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
  const uploadFile = async (file: File, path: string): Promise<string> => {
    if (!storage) {
      throw new Error("Firebase Storage is not initialized.");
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

  /**
   * Handles uploading a recipe image.
   * @param newImageFile The new image file to upload.
   * @param recipeId The ID of the recipe, used to create a predictable storage path.
   * @returns The public URL of the newly uploaded image.
   */
  const handleImageUpdate = async (newImageFile: File, recipeId: string): Promise<string> => {
    // 1. Upload the new image
    // Using a predictable path helps in managing the files.
    const fileExtension = newImageFile.name.split('.').pop() || 'jpg';
    const imagePath = `recipes/${recipeId}/${Date.now()}.${fileExtension}`;
    const newImageUrl = await uploadFile(newImageFile, imagePath);

    return newImageUrl;
  };

  return { uploadFile, handleImageUpdate, error, isUploading };
}

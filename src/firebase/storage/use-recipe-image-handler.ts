'use client';

import { useState } from 'react';
import { useFirebase } from '@/firebase/provider';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';

export function useRecipeImageHandler() {
  const { storage } = useFirebase();
  const [error, setError] = useState<Error | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  /**
   * Deletes an image from Firebase Storage using its public URL.
   * @param imageUrl The public URL of the image to delete.
   * @returns A promise that resolves when the image is deleted.
   */
  const deleteImageByUrl = async (imageUrl: string | null | undefined): Promise<void> => {
    if (!imageUrl || !storage) return;

    try {
      // Firebase Storage URLs for web have a predictable format, but using refFromURL is safer
      // However, if we only have the download URL, we need to parse it.
      // A common approach is to store files under a predictable path like `recipes/{recipeId}.jpg`
      // Here, we'll try to extract the path from the URL.
      // This is brittle and depends on the URL format not changing.
      const imagePath = decodeURIComponent(new URL(imageUrl).pathname.split('/o/')[1].split('?')[0]);
      
      if (imagePath) {
        const imageRef = ref(storage, imagePath);
        await deleteObject(imageRef);
      }
    } catch (e) {
      // We can choose to log this error but not throw, as failing to delete an old image
      // shouldn't block the user's main action (like updating a recipe).
      console.error("Failed to delete old image from storage:", e);
    }
  };
  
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
   * Handles updating a recipe's image. Deletes the old one if it exists and uploads the new one.
   * @param oldImageUrl The URL of the image to be replaced. Can be null if there's no previous image.
   * @param newImageFile The new image file to upload.
   * @param recipeId The ID of the recipe, used to create a predictable storage path.
   * @returns The public URL of the newly uploaded image.
   */
  const handleImageUpdate = async (oldImageUrl: string | null, newImageFile: File, recipeId: string): Promise<string> => {
    // 1. Delete the old image if it exists
    if (oldImageUrl) {
      await deleteImageByUrl(oldImageUrl);
    }

    // 2. Upload the new image
    // Using a predictable path helps in managing the files.
    const fileExtension = newImageFile.name.split('.').pop() || 'jpg';
    const imagePath = `recipes/${recipeId}.${fileExtension}`;
    const newImageUrl = await uploadFile(newImageFile, imagePath);

    return newImageUrl;
  };

  return { uploadFile, handleImageUpdate, deleteImageByUrl, error, isUploading };
}

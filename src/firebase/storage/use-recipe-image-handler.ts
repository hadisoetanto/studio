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
      // Use ref() with the URL to get the correct storage reference
      const imageRef = ref(storage, imageUrl);
      await deleteObject(imageRef);
    } catch (e: any) {
      if (e.code === 'storage/object-not-found') {
        // If the object doesn't exist, we can consider it a success.
        console.log("Image to delete not found in storage, skipping.");
        return;
      }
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
   * Handles updating a recipe's image. This version does NOT delete the old one.
   * @param oldImageUrl The URL of the image to be replaced (currently unused, for simplicity).
   * @param newImageFile The new image file to upload.
   * @param recipeId The ID of the recipe, used to create a predictable storage path.
   * @returns The public URL of the newly uploaded image.
   */
  const handleImageUpdate = async (oldImageUrl: string | null, newImageFile: File, recipeId: string): Promise<string> => {
    // For simplicity and to fix the bug, we are no longer deleting the old image upon update.
    // The old image will become an orphan in storage. Deletion now only happens when a recipe is fully deleted.
    
    // 1. Upload the new image
    // Using a predictable path helps in managing the files.
    const fileExtension = newImageFile.name.split('.').pop() || 'jpg';
    const imagePath = `recipes/${recipeId}/${Date.now()}.${fileExtension}`;
    const newImageUrl = await uploadFile(newImageFile, imagePath);

    return newImageUrl;
  };

  return { uploadFile, handleImageUpdate, deleteImageByUrl, error, isUploading };
}

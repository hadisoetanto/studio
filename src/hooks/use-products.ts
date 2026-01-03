'use client';

import { useMemo } from 'react';
import { type Product } from '@/lib/types';
import {
  useCollection,
  useUser,
  useFirestore,
  useMemoFirebase,
  updateDocumentNonBlocking,
  addDocumentNonBlocking,
  deleteDocumentNonBlocking,
} from '@/firebase';
import { collection, doc, query, where, getDocs, addDoc, updateDoc, Timestamp, serverTimestamp } from 'firebase/firestore';
import { useRecipeImageHandler } from '@/firebase/storage/use-recipe-image-handler';


const capitalizeWords = (str: string) => {
  if (!str) return '';
  return str.replace(/\b\w/g, char => char.toUpperCase());
};

export function useProducts() {
  const { user } = useUser();
  const firestore = useFirestore();
  const { deleteImageByUrl } = useRecipeImageHandler();

  const recipesCollection = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'recipes');
  }, [firestore]);

  const {
    data: products,
    isLoading: loading,
    error,
  } = useCollection<Product>(recipesCollection);

  const toggleFavorite = (id: string) => {
    const product = products?.find((p) => p.id === id);
    if (!product || !firestore || !user) return;

    const recipeRef = doc(firestore, 'recipes', id);
    updateDocumentNonBlocking(recipeRef, { featured: !product.featured });
  };
  
  const addProduct = async (newProductData: Omit<Product, 'id'>) => {
    if (!recipesCollection || !user) throw new Error("Recipes collection not available or user not logged in");
    const dataWithTimestamp = { ...newProductData, updatedAt: serverTimestamp(), createdAt: serverTimestamp() };
    const docRef = await addDoc(recipesCollection, dataWithTimestamp);
    
    // If there's an image, let's update the recipe with the final correct image URL path
    if (newProductData.imageUrl.includes(docRef.id)) {
        const finalUrl = newProductData.imageUrl.replace('new-recipe', docRef.id);
        const recipeRef = doc(firestore, 'recipes', docRef.id);
        await updateDoc(recipeRef, { imageUrl: finalUrl });
    }

    return docRef.id;
  };
  
  const updateProduct = async (id: string, updatedData: Partial<Product>) => {
    if (!firestore || !user) return;
    const recipeRef = doc(firestore, 'recipes', id);
    const dataWithTimestamp = { ...updatedData, updatedAt: serverTimestamp() };
    await updateDoc(recipeRef, dataWithTimestamp);
  };
  
  const deleteProduct = async (id: string, imageUrl?: string) => {
    if (!firestore || !user) return;
    if (imageUrl) {
      await deleteImageByUrl(imageUrl).catch(console.error); // Log error but don't block deletion
    }
    const recipeRef = doc(firestore, 'recipes', id);
    deleteDocumentNonBlocking(recipeRef);
  };


  const deleteCategory = (categoryName: string) => {
    if (!products || !firestore || !user) return;
    products.forEach((p) => {
      if (p.category === categoryName) {
        const recipeRef = doc(firestore, 'recipes', p.id);
        updateDocumentNonBlocking(recipeRef, { category: 'Uncategorized', updatedAt: serverTimestamp() });
      }
    });
  };

  const updateCategory = async (oldCategoryName: string, newCategoryName: string) => {
    if (!recipesCollection || !user) return;
    const q = query(recipesCollection, where('category', '==', oldCategoryName));
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((document) => {
      updateDocumentNonBlocking(document.ref, { category: newCategoryName, updatedAt: serverTimestamp() });
    });
  };

  const featuredProducts = useMemo(() => {
    return products?.filter((p) => p.featured) || [];
  }, [products]);

  const newestProducts = useMemo(() => {
    if (!products) return [];
    return [...products]
      .sort((a, b) => {
        const timeA = a.updatedAt || a.createdAt;
        const timeB = b.updatedAt || b.createdAt;

        const dateA = timeA ? (timeA as Timestamp).toDate() : null;
        const dateB = timeB ? (timeB as Timestamp).toDate() : null;

        if (dateB && dateA) {
          return dateB.getTime() - dateA.getTime();
        }
        if (dateB) return 1; // b is newer
        if (dateA) return -1; // a is newer
        return 0; // no dates
      })
      .slice(0, 5);
  }, [products]);

  return {
    products: products || [],
    featuredProducts,
    newestProducts,
    loading,
    error,
    toggleFavorite,
    deleteCategory,
    updateCategory,
    addProduct,
    updateProduct,
    deleteProduct,
  };
}

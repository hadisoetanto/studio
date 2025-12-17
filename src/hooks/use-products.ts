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
  setDocumentNonBlocking,
  useFirebase
} from '@/firebase';
import { collection, doc, query, where, getDocs, addDoc, updateDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

const capitalizeWords = (str: string) => {
  if (!str) return '';
  return str.replace(/\b\w/g, char => char.toUpperCase());
};

export function useProducts() {
  const { user } = useUser();
  const firestore = useFirestore();
  const { storage } = useFirebase();

  const recipesCollection = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return collection(firestore, 'recipes');
  }, [firestore, user]);

  const {
    data: products,
    isLoading: loading,
    error,
  } = useCollection<Product>(recipesCollection);

  const toggleFavorite = (id: string) => {
    const product = products?.find((p) => p.id === id);
    if (!product || !firestore) return;

    const recipeRef = doc(firestore, 'recipes', id);
    updateDocumentNonBlocking(recipeRef, { featured: !product.featured });
  };
  
  const uploadImage = async (file: File, path: string): Promise<string> => {
    if (!storage) {
        throw new Error("Firebase Storage is not initialized.");
    }
    const storageRef = ref(storage, path);
    const snapshot = await uploadBytes(storageRef, file);
    return getDownloadURL(snapshot.ref);
  };
  
  const addProduct = async (newProductData: Omit<Product, 'id'>) => {
    if (!recipesCollection) return;
    const newDocRef = await addDoc(recipesCollection, newProductData);
    return newDocRef.id;
  };
  
  const updateProduct = async (id: string, updatedData: Partial<Product>) => {
    if (!firestore) return;
    const recipeRef = doc(firestore, 'recipes', id);
    await updateDoc(recipeRef, updatedData);
  };
  
  const deleteProduct = (id: string) => {
    if (!firestore) return;
    const recipeRef = doc(firestore, 'recipes', id);
    deleteDocumentNonBlocking(recipeRef);
  };


  const deleteCategory = (categoryName: string) => {
    if (!products || !firestore) return;
    products.forEach((p) => {
      if (p.category === categoryName) {
        const recipeRef = doc(firestore, 'recipes', p.id);
        updateDocumentNonBlocking(recipeRef, { category: 'Uncategorized' });
      }
    });
  };

  const updateCategory = async (oldCategoryName: string, newCategoryName: string) => {
    if (!recipesCollection) return;
    const q = query(recipesCollection, where('category', '==', oldCategoryName));
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((document) => {
      updateDocumentNonBlocking(document.ref, { category: newCategoryName });
    });
  };

  const featuredProducts = useMemo(() => {
    return products?.filter((p) => p.featured) || [];
  }, [products]);

  return {
    products: products || [],
    featuredProducts,
    loading,
    error,
    toggleFavorite,
    deleteCategory,
    updateCategory,
    addProduct,
    updateProduct,
    deleteProduct,
    uploadImage,
  };
}

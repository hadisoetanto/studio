'use client';

import { useMemo } from 'react';
import { type Product } from '@/lib/types';
import {
  useCollection,
  useUser,
  useFirestore,
  useMemoFirebase,
  updateDocumentNonBlocking,
} from '@/firebase';
import { collection, doc } from 'firebase/firestore';

export function useProducts() {
  const { user } = useUser();
  const firestore = useFirestore();

  const recipesCollection = useMemoFirebase(() => {
    if (!user) return null;
    return collection(firestore, 'users', user.uid, 'recipes');
  }, [firestore, user]);

  const {
    data: products,
    isLoading: loading,
    error,
  } = useCollection<Product>(recipesCollection);

  const toggleFavorite = (id: string) => {
    if (!user) return;
    const product = products?.find((p) => p.id === id);
    if (!product) return;

    const recipeRef = doc(firestore, 'users', user.uid, 'recipes', id);
    updateDocumentNonBlocking(recipeRef, { featured: !product.featured });
  };

  const deleteCategory = (categoryName: string) => {
    if (!user || !products) return;
    products.forEach((p) => {
      if (p.category === categoryName) {
        const recipeRef = doc(firestore, 'users', user.uid, 'recipes', p.id);
        updateDocumentNonBlocking(recipeRef, { category: 'Uncategorized' });
      }
    });
  };

  const updateCategory = (oldCategoryName: string, newCategoryName: string) => {
    if (!user || !products) return;
    products.forEach((p) => {
      if (p.category === oldCategoryName) {
        const recipeRef = doc(firestore, 'users', user.uid, 'recipes', p.id);
        updateDocumentNonBlocking(recipeRef, { category: newCategoryName });
      }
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
  };
}

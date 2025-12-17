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
} from '@/firebase';
import { collection, doc, query, where, getDocs } from 'firebase/firestore';

const capitalizeWords = (str: string) => {
  if (!str) return '';
  return str.replace(/\b\w/g, char => char.toUpperCase());
};

export function useProducts() {
  const { user } = useUser();
  const firestore = useFirestore();

  const recipesCollection = useMemoFirebase(() => {
    if (!user) return null;
    return collection(firestore, 'recipes');
  }, [firestore, user]);

  const {
    data: products,
    isLoading: loading,
    error,
  } = useCollection<Product>(recipesCollection);

  const toggleFavorite = (id: string) => {
    const product = products?.find((p) => p.id === id);
    if (!product) return;

    const recipeRef = doc(firestore, 'recipes', id);
    updateDocumentNonBlocking(recipeRef, { featured: !product.featured });
  };
  
  const addProduct = (newProductData: Partial<Omit<Product, 'id' | 'featured'>>) => {
    if (!recipesCollection) return;

    const fullProductData: Omit<Product, 'id'> = {
        name: capitalizeWords(newProductData.name || ''),
        description: newProductData.description || '',
        category: newProductData.category || 'Uncategorized',
        ingredients: newProductData.ingredients || '',
        instructions: newProductData.instructions || '',
        imageUrl: newProductData.imageUrl || 'https://picsum.photos/seed/default/400/500',
        imageHint: newProductData.imageHint || capitalizeWords(newProductData.name || 'recipe'),
        featured: false,
        source: newProductData.source || 'User',
    };

    addDocumentNonBlocking(recipesCollection, fullProductData);
  };
  
  const updateProduct = (id: string, updatedData: Partial<Product>) => {
    const recipeRef = doc(firestore, 'recipes', id);
    // Ensure we don't pass an empty string for imageUrl, use a default placeholder instead
    if (updatedData.imageUrl === '') {
        updatedData.imageUrl = 'https://picsum.photos/seed/default/400/500';
    }
    updateDocumentNonBlocking(recipeRef, updatedData);
  };


  const deleteCategory = (categoryName: string) => {
    if (!products) return;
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
  };
}

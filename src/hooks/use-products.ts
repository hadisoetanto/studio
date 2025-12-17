'use client';

import { useMemo } from 'react';
import { type Product, type RecipeIngredient } from '@/lib/types';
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
    // Only return the collection reference if the user is authenticated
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

    const fullProductData = {
        name: capitalizeWords(newProductData.name || ''),
        description: newProductData.description || '',
        category: newProductData.category || 'Uncategorized',
        ingredients: newProductData.ingredients || [],
        instructions: newProductData.instructions || '',
        imageUrl: newProductData.imageUrl || 'https://picsum.photos/seed/default/400/500',
        featured: false,
        source: newProductData.source || 'User',
        imageHint: newProductData.imageHint || capitalizeWords(newProductData.name || ''),
    };

    addDocumentNonBlocking(recipesCollection, fullProductData);
  };
  
  const updateProduct = (id: string, updatedData: Partial<Product>) => {
    const recipeRef = doc(firestore, 'recipes', id);
    // Ensure we don't pass an empty string for imageUrl
    if (updatedData.imageUrl === '') {
        delete updatedData.imageUrl;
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

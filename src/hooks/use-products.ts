
'use client';

import { useMemo } from 'react';
import { type Product } from '@/lib/types';
import {
  useCollection,
  useFirestore,
  useMemoFirebase,
  addDocumentNonBlocking,
  deleteDocumentNonBlocking,
} from '@/firebase';
import { collection, doc, query, where, getDocs, addDoc, updateDoc, Timestamp, serverTimestamp } from 'firebase/firestore';


const capitalizeWords = (str: string) => {
  if (!str) return '';
  return str.replace(/\b\w/g, char => char.toUpperCase());
};

export function useProducts() {
  const firestore = useFirestore();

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
    if (!product || !firestore) return;

    const recipeRef = doc(firestore, 'recipes', id);
    updateDoc(recipeRef, { featured: !product.featured });
  };
  
  const addProduct = async (newProductData: Omit<Product, 'id'>) => {
    if (!recipesCollection) throw new Error("Recipes collection not available");
    const docRef = await addDoc(recipesCollection, newProductData);
    return docRef.id;
  };
  
  const updateProduct = async (id: string, updatedData: Partial<Product>) => {
    if (!firestore) return;
    const recipeRef = doc(firestore, 'recipes', id);
    const dataWithTimestamp = { ...updatedData, updatedAt: serverTimestamp() };
    await updateDoc(recipeRef, dataWithTimestamp);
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
        updateDoc(recipeRef, { category: 'Uncategorized', updatedAt: serverTimestamp() });
      }
    });
  };

  const updateCategory = async (oldCategoryName: string, newCategoryName: string) => {
    if (!recipesCollection) return;
    const q = query(recipesCollection, where('category', '==', oldCategoryName));
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((document) => {
      updateDoc(document.ref, { category: newCategoryName, updatedAt: serverTimestamp() });
    });
  };
  
  const duplicateProduct = async (id: string) => {
    if (!products || !recipesCollection) return;
    
    const productToDuplicate = products.find(p => p.id === id);
    if (!productToDuplicate) return;

    // Find the base name without the (n) suffix
    const baseName = productToDuplicate.name.replace(/\s\(\d+\)$/, '');

    // Find all recipes with the same base name to determine the next number
    const existingDuplicates = products.filter(p => p.name.startsWith(baseName));
    let nextNumber = 1;
    const regex = new RegExp(`^${baseName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:\\s\\((\\d+)\\))?$`);

    existingDuplicates.forEach(p => {
        const match = p.name.match(regex);
        if (match) {
            const num = match[1] ? parseInt(match[1], 10) : 0;
            if (num >= nextNumber) {
                nextNumber = num + 1;
            }
        }
    });

    const newName = `${baseName} (${nextNumber})`;
    
    const { id: oldId, createdAt, updatedAt, ...restOfProduct } = productToDuplicate;

    const newProductData: Omit<Product, 'id'> = {
      ...restOfProduct,
      name: newName,
      featured: false, // Duplicated recipes are not featured by default
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    
    await addProduct(newProductData);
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
      .slice(0, 8);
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
    duplicateProduct,
  };
}


'use client';

import { useMemo } from 'react';
import { type Category } from '@/lib/types';
import {
  useCollection,
  useFirestore,
  useMemoFirebase,
  addDocumentNonBlocking,
  deleteDocumentNonBlocking,
  updateDocumentNonBlocking,
} from '@/firebase';
import { collection, where, query, getDocs } from 'firebase/firestore';

export function useCategories() {
  const firestore = useFirestore();

  const categoriesCollection = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'categories');
  }, [firestore]);

  const {
    data: categoriesData,
    isLoading: loading,
    error,
  } = useCollection<Category>(categoriesCollection);

  const categories = useMemo(() => {
    const userCategories = categoriesData || [];
    const specialCategories: Category[] = [
      { id: 'uncategorized', name: 'Uncategorized', icon: 'Archive' },
    ];
    // Add "All" category for filtering purposes in other pages, but not for display here
    const allCategoriesForFiltering = [{ id: 'all', name: 'All', icon: 'List' }, ...specialCategories, ...userCategories];
    
    // The component using this hook can decide to filter out 'All' if not needed for display
    return allCategoriesForFiltering;

  }, [categoriesData]);
  
  const displayableCategories = useMemo(() => {
    return categories.filter(c => c.name !== 'All');
  }, [categories]);


  const addCategory = (name: string, icon: string) => {
    if (!categoriesCollection) return;
    // Don't add if it already exists
    if (categories.find((c) => c.name.toLowerCase() === name.toLowerCase())) {
      return;
    }
    addDocumentNonBlocking(categoriesCollection, { name, icon });
  };

  const deleteCategory = async (name: string) => {
    if (!categoriesCollection) return;
    const q = query(categoriesCollection, where('name', '==', name));
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
      deleteDocumentNonBlocking(doc.ref);
    });
  };

  const updateCategory = async (
    oldName: string,
    newName: string,
    newIcon?: string
  ) => {
    if (!categoriesCollection) return;
    const q = query(categoriesCollection, where('name', '==', oldName));
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((document) => {
      const updateData: { name: string; icon?: string } = { name: newName };
      if (newIcon) {
        updateData.icon = newIcon;
      }
      updateDocumentNonBlocking(document.ref, updateData);
    });
  };

  return {
    categories: displayableCategories, // Expose only displayable categories by default
    allCategories: categories, // Expose all categories for filtering purposes
    loading,
    error,
    addCategory,
    deleteCategory,
    updateCategory,
  };
}

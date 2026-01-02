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
  useUser,
} from '@/firebase';
import { collection, doc, where, query, getDocs } from 'firebase/firestore';

export function useCategories() {
  const firestore = useFirestore();
  const { user } = useUser();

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
      { id: 'all', name: 'All', icon: 'List' },
      { id: 'uncategorized', name: 'Uncategorized', icon: 'Archive' },
    ];
    return [...specialCategories, ...userCategories];
  }, [categoriesData]);

  const addCategory = (name: string, icon: string) => {
    if (!categoriesCollection || !user) return;
    // Don't add if it already exists
    if (categories.find((c) => c.name.toLowerCase() === name.toLowerCase())) {
      return;
    }
    addDocumentNonBlocking(categoriesCollection, { name, icon });
  };

  const deleteCategory = async (name: string) => {
    if (!categoriesCollection || !user) return;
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
    if (!categoriesCollection || !user) return;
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
    categories,
    loading,
    error,
    addCategory,
    deleteCategory,
    updateCategory,
  };
}

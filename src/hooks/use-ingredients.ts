'use client';

import { useMemo } from 'react';
import { type Ingredient } from '@/lib/types';
import {
  useCollection,
  useFirestore,
  useMemoFirebase,
  addDocumentNonBlocking,
  deleteDocumentNonBlocking,
  updateDocumentNonBlocking,
} from '@/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';

export function useIngredients() {
  const firestore = useFirestore();

  const ingredientsCollection = useMemoFirebase(() => {
    return collection(firestore, 'ingredients');
  }, [firestore]);

  const {
    data: ingredientsData,
    isLoading: loading,
    error,
  } = useCollection<Ingredient>(ingredientsCollection);

  const ingredients = useMemo(() => {
    return ingredientsData || [];
  }, [ingredientsData]);

  const addIngredient = (name: string, icon: string) => {
    if (!ingredientsCollection) return;
    // Don't add if it already exists
    if (ingredients.find((i) => i.name.toLowerCase() === name.toLowerCase())) {
      return;
    }
    addDocumentNonBlocking(ingredientsCollection, { name, icon });
  };

  const deleteIngredient = async (name: string) => {
    if (!ingredientsCollection) return;
    const q = query(ingredientsCollection, where('name', '==', name));
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
      deleteDocumentNonBlocking(doc.ref);
    });
  };

  const updateIngredient = async (
    oldName: string,
    newName: string,
    newIcon?: string
  ) => {
    if (!ingredientsCollection) return;
    const q = query(ingredientsCollection, where('name', '==', oldName));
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
    ingredients,
    loading,
    error,
    addIngredient,
    deleteIngredient,
    updateIngredient,
  };
}

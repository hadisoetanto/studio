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

  const addIngredient = (ingredientData: Omit<Ingredient, 'id'>) => {
    if (!ingredientsCollection) return;
    // Don't add if it already exists
    if (ingredients.find((i) => i.name.toLowerCase() === ingredientData.name.toLowerCase())) {
      return;
    }
    addDocumentNonBlocking(ingredientsCollection, ingredientData);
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
    ingredientData: Partial<Omit<Ingredient, 'id'>>
  ) => {
    if (!ingredientsCollection) return;
    const q = query(ingredientsCollection, where('name', '==', oldName));
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((document) => {
      updateDocumentNonBlocking(document.ref, ingredientData);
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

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
import { collection, query, where, getDocs, doc, runTransaction } from 'firebase/firestore';
import { INITIAL_INGREDIENTS } from '@/lib/ingredients-data';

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
    const dbIngredients = ingredientsData || [];
    // Combine initial ingredients with fetched ones, avoiding duplicates
    const all = [...INITIAL_INGREDIENTS, ...dbIngredients];
    const uniqueNames = new Set<string>();
    return all.filter(ing => {
      const isDuplicate = uniqueNames.has(ing.name.toLowerCase());
      uniqueNames.add(ing.name.toLowerCase());
      return !isDuplicate;
    });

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

  const updateStock = async (ingredientId: string, amount: number) => {
    if (!firestore) return;
    const ingredientRef = doc(firestore, 'ingredients', ingredientId);

    try {
      await runTransaction(firestore, async (transaction) => {
        const ingredientDoc = await transaction.get(ingredientRef);
        if (!ingredientDoc.exists()) {
          throw "Document does not exist!";
        }
        const currentStock = ingredientDoc.data().stock || 0;
        const newStock = Math.max(0, currentStock + amount);
        transaction.update(ingredientRef, { stock: newStock });
      });
    } catch (e) {
      console.error("Transaction failed: ", e);
    }
  };

  return {
    ingredients,
    loading,
    error,
    addIngredient,
    deleteIngredient,
    updateIngredient,
    updateStock,
  };
}

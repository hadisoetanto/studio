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
  useUser,
} from '@/firebase';
import { collection, query, where, getDocs, doc, runTransaction } from 'firebase/firestore';

export function useIngredients() {
  const firestore = useFirestore();
  const { user } = useUser();

  const ingredientsCollection = useMemoFirebase(() => {
    if (!firestore) return null;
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
    if (!ingredientsCollection || !user) return;
    // Don't add if it already exists
    if (ingredients.find((i) => i.name.toLowerCase() === ingredientData.name.toLowerCase())) {
      return;
    }
    addDocumentNonBlocking(ingredientsCollection, ingredientData);
  };

  const deleteIngredient = async (name: string) => {
    if (!ingredientsCollection || !user) return;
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
    if (!ingredientsCollection || !user) return;
    const q = query(ingredientsCollection, where('name', '==', oldName));
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((document) => {
      updateDocumentNonBlocking(document.ref, ingredientData);
    });
  };

  const updateStock = async (ingredientId: string, amount: number) => {
    if (!firestore || !user) return;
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

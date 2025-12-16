'use client';

import { useEffect, useState } from 'react';
import { useUser, useFirestore, addDocumentNonBlocking } from '@/firebase';
import { collection, getDocs } from 'firebase/firestore';
import { INITIAL_PRODUCTS } from '@/lib/data';
import { INITIAL_CATEGORIES } from '@/lib/categories';

export function useDataSeeder() {
  const { user } = useUser();
  const firestore = useFirestore();
  const [isSeeding, setIsSeeding] = useState(false);

  useEffect(() => {
    const seedData = async () => {
      if (!user || isSeeding) return;

      setIsSeeding(true);

      try {
        const recipesCollection = collection(
          firestore,
          'users',
          user.uid,
          'recipes'
        );
        const categoriesCollection = collection(
          firestore,
          'users',
          user.uid,
          'categories'
        );

        const recipesSnapshot = await getDocs(recipesCollection);
        if (recipesSnapshot.empty) {
          console.log('Seeding recipes for new user...');
          for (const product of INITIAL_PRODUCTS) {
            addDocumentNonBlocking(recipesCollection, product);
          }
        }

        const categoriesSnapshot = await getDocs(categoriesCollection);
        if (categoriesSnapshot.empty) {
          console.log('Seeding categories for new user...');
          for (const category of INITIAL_CATEGORIES) {
            addDocumentNonBlocking(categoriesCollection, category);
          }
        }
      } catch (error) {
        console.error('Error seeding data:', error);
      } finally {
        setIsSeeding(false);
      }
    };

    seedData();
  }, [user, firestore, isSeeding]);
}

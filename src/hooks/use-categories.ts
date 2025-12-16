'use client';

import { useState, useEffect, useCallback } from 'react';
import { type Category } from '@/lib/types';
import { INITIAL_CATEGORIES } from '@/lib/categories';

const CATEGORIES_STORAGE_KEY = 'furniShopCategories';

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedCategories = localStorage.getItem(CATEGORIES_STORAGE_KEY);
      let loadedCategories: Category[];
      if (storedCategories) {
        loadedCategories = JSON.parse(storedCategories);
      } else {
        loadedCategories = INITIAL_CATEGORIES.filter(c => c.name !== 'All' && c.name !== 'Uncategorized');
        localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(loadedCategories));
      }

      // Ensure 'All' and 'Uncategorized' are always present and at the start/end.
      const specialCategories = INITIAL_CATEGORIES.filter(c => c.name === 'All' || c.name === 'Uncategorized');
      const userCategories = loadedCategories.filter(c => c.name !== 'All' && c.name !== 'Uncategorized');
      
      const finalCategories = [
        specialCategories.find(c => c.name === 'All')!,
        ...userCategories,
        specialCategories.find(c => c.name === 'Uncategorized')!,
      ];

      setCategories(finalCategories);

    } catch (error) {
      console.error("Failed to access localStorage", error);
      setCategories(INITIAL_CATEGORIES);
    } finally {
      setLoading(false);
    }
  }, []);

  const saveCategories = (newCategories: Category[]) => {
    setCategories(newCategories);
    try {
        const storableCategories = newCategories.filter(c => c.name !== 'All' && c.name !== 'Uncategorized');
        localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(storableCategories));
    } catch (error) {
        console.error("Failed to save to localStorage", error);
    }
  };

  const addCategory = useCallback((name: string, icon: string) => {
    const uncategorizedIndex = categories.findIndex(c => c.name === 'Uncategorized');
    const newCategory = { name, icon };
    const newCategories = [
        ...categories.slice(0, uncategorizedIndex),
        newCategory,
        ...categories.slice(uncategorizedIndex)
    ];
    saveCategories(newCategories);
  }, [categories]);
  
  const deleteCategory = useCallback((name: string) => {
    const newCategories = categories.filter(c => c.name !== name);
    saveCategories(newCategories);
  }, [categories]);

  const updateCategory = useCallback((oldName: string, newName: string, newIcon?: string) => {
    const newCategories = categories.map(c => {
      if (c.name === oldName) {
        return { ...c, name: newName, icon: newIcon || c.icon };
      }
      return c;
    });
    saveCategories(newCategories);
  }, [categories]);

  return {
    categories,
    loading,
    addCategory,
    deleteCategory,
    updateCategory,
  };
}

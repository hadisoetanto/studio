'use client';

import { useState, useEffect, useCallback } from 'react';
import { type Category } from '@/lib/types';
import { INITIAL_CATEGORIES } from '@/lib/categories';
import { List } from 'lucide-react';

const CATEGORIES_STORAGE_KEY = 'furniShopCategories';

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedCategories = localStorage.getItem(CATEGORIES_STORAGE_KEY);
      let loadedCategories: Category[];
      if (storedCategories) {
        const parsedCategories: { name: string }[] = JSON.parse(storedCategories);
        
        loadedCategories = parsedCategories.map((c) => {
            const initialCategory = INITIAL_CATEGORIES.find(ic => ic.name === c.name);
            return { ...c, icon: initialCategory ? initialCategory.icon : INITIAL_CATEGORIES.find(ic => ic.name === 'Uncategorized')!.icon };
        });

        // Ensure "All" category is always present
        if (!loadedCategories.find(c => c.name === 'All')) {
          loadedCategories.unshift({ name: 'All', icon: List });
        }

      } else {
        loadedCategories = INITIAL_CATEGORIES;
        localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(INITIAL_CATEGORIES.map(({ name }) => ({ name }))));
      }
      setCategories(loadedCategories);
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
        // Only store the name, as the icon is a function and can't be serialized
        // Also, don't store "All" category to prevent duplicates on load
        const storableCategories = newCategories.filter(c => c.name !== 'All').map(({ name }) => ({ name }));
        localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(storableCategories));
    } catch (error) {
        console.error("Failed to save to localStorage", error);
    }
  };
  
  const deleteCategory = useCallback((name: string) => {
    const newCategories = categories.filter(c => c.name !== name);
    saveCategories(newCategories);
  }, [categories]);

  const updateCategory = useCallback((oldName: string, newName: string) => {
    const newCategories = categories.map(c => 
      c.name === oldName ? { ...c, name: newName } : c
    );
    saveCategories(newCategories);
  }, [categories]);

  return {
    categories,
    loading,
    deleteCategory,
    updateCategory,
  };
}

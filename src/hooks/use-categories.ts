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
      if (storedCategories) {
        // We need to re-assign icons as they are not stored in JSON
        const parsedCategories = JSON.parse(storedCategories).map((c: { name: string }) => {
            const initialCategory = INITIAL_CATEGORIES.find(ic => ic.name === c.name);
            return { ...c, icon: initialCategory ? initialCategory.icon : INITIAL_CATEGORIES.find(ic => ic.name === 'Uncategorized')!.icon };
        });
        setCategories(parsedCategories);
      } else {
        setCategories(INITIAL_CATEGORIES);
        localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(INITIAL_CATEGORIES.map(({ name }) => ({ name }))));
      }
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
        localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(newCategories.map(({ name }) => ({ name }))));
    } catch (error) {
        console.error("Failed to save to localStorage", error);
    }
  };
  
  const deleteCategory = useCallback((name: string) => {
    const newCategories = categories.filter(c => c.name !== name);
    saveCategories(newCategories);
  }, [categories]);

  return {
    categories,
    loading,
    deleteCategory,
  };
}

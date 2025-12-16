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
        if (!loadedCategories.find(c => c.name === 'All')) {
          loadedCategories.unshift({ name: 'All', icon: 'List' });
        }
      } else {
        loadedCategories = INITIAL_CATEGORIES;
        localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(INITIAL_CATEGORIES));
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
        const storableCategories = newCategories.filter(c => c.name !== 'All');
        localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(storableCategories));
    } catch (error) {
        console.error("Failed to save to localStorage", error);
    }
  };
  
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
    deleteCategory,
    updateCategory,
  };
}

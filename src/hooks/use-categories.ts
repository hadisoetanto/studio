"use client";

import { useState, useEffect } from 'react';
import { type Category } from '@/lib/types';

const CATEGORIES_STORAGE_KEY = 'furniShopCategories';

const INITIAL_CATEGORIES: Category[] = [
  { id: '1', name: 'Chair', icon: 'Armchair' },
  { id: '2', name: 'Lamp', icon: 'Lamp' },
  { id: '3', name: 'Table', icon: 'Table' },
  { id: '4', name: 'Sofa', icon: 'Sofa' },
];

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedCategories = localStorage.getItem(CATEGORIES_STORAGE_KEY);
      if (storedCategories) {
        setCategories(JSON.parse(storedCategories));
      } else {
        setCategories(INITIAL_CATEGORIES);
        localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(INITIAL_CATEGORIES));
      }
    } catch (error) {
      console.error("Failed to load categories from localStorage", error);
      setCategories(INITIAL_CATEGORIES);
    } finally {
      setLoading(false);
    }
  }, []);

  const updateCategories = (newCategories: Category[]) => {
    setCategories(newCategories);
    localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(newCategories));
  };

  const addCategory = (name: string, icon: string) => {
    const newCategory: Category = {
      id: new Date().getTime().toString(),
      name,
      icon,
    };
    updateCategories([...categories, newCategory]);
  };

  const editCategory = (id: string, name: string, icon: string) => {
    const newCategories = categories.map(c => (c.id === id ? { ...c, name, icon } : c));
    updateCategories(newCategories);
  };

  const deleteCategory = (id: string) => {
    const newCategories = categories.filter(c => c.id !== id);
    updateCategories(newCategories);
  };

  return {
    categories,
    loading,
    addCategory,
    editCategory,
    deleteCategory,
  };
}

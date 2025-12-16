"use client";

import { useState, useEffect, useCallback } from 'react';
import { type Product } from '@/lib/types';
import { INITIAL_PRODUCTS } from '@/lib/data';

const PRODUCTS_STORAGE_KEY = 'furniShopProducts';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedProducts = localStorage.getItem(PRODUCTS_STORAGE_KEY);
      if (storedProducts) {
        setProducts(JSON.parse(storedProducts));
      } else {
        setProducts(INITIAL_PRODUCTS);
        localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(INITIAL_PRODUCTS));
      }
    } catch (error) {
      console.error("Failed to access localStorage", error);
      setProducts(INITIAL_PRODUCTS);
    } finally {
      setLoading(false);
    }
  }, []);

  const saveProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    try {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(newProducts));
    } catch (error) {
      console.error("Failed to save to localStorage", error);
    }
  };

  const toggleFavorite = useCallback((id: string) => {
    const newProducts = products.map(p => 
      p.id === id ? { ...p, featured: !p.featured } : p
    );
    saveProducts(newProducts);
  }, [products]);

  const deleteCategory = useCallback((categoryName: string) => {
    const newProducts = products.map(p =>
      p.category === categoryName ? { ...p, category: 'Uncategorized' } : p
    );
    saveProducts(newProducts);
  }, [products]);

  const updateCategory = useCallback((oldCategoryName: string, newCategoryName: string) => {
    const newProducts = products.map(p =>
      p.category === oldCategoryName ? { ...p, category: newCategoryName } : p
    );
    saveProducts(newProducts);
  }, [products]);

  const featuredProducts = products.filter(p => p.featured);

  return {
    products,
    featuredProducts,
    loading,
    toggleFavorite,
    deleteCategory,
    updateCategory,
  };
}

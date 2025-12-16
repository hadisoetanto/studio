"use client";

import { useState, useEffect, useCallback } from 'react';
import { type Recipe } from '@/lib/types';
import { INITIAL_RECIPES } from '@/lib/data';
import { useToast } from './use-toast';

const RECIPES_STORAGE_KEY = 'chefSyncRecipes';

export function useRecipes() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // This effect runs only on the client side
    try {
      const storedRecipes = localStorage.getItem(RECIPES_STORAGE_KEY);
      if (storedRecipes) {
        setRecipes(JSON.parse(storedRecipes));
      } else {
        // If no recipes in storage, load initial data
        setRecipes(INITIAL_RECIPES);
        localStorage.setItem(RECIPES_STORAGE_KEY, JSON.stringify(INITIAL_RECIPES));
      }
    } catch (error) {
      console.error("Failed to load recipes from localStorage", error);
      setRecipes(INITIAL_RECIPES);
    } finally {
      setLoading(false);
    }
  }, []);

  const updateStorage = (updatedRecipes: Recipe[]) => {
    try {
      localStorage.setItem(RECIPES_STORAGE_KEY, JSON.stringify(updatedRecipes));
      setRecipes(updatedRecipes);
    } catch (error) {
      console.error("Failed to save recipes to localStorage", error);
      toast({
        title: "Error",
        description: "Could not save recipes. Your changes might not be persisted.",
        variant: "destructive",
      });
    }
  };

  const addRecipe = useCallback((recipe: Omit<Recipe, 'id' | 'rating' | 'featured'>) => {
    const newRecipe: Recipe = {
      ...recipe,
      id: crypto.randomUUID(),
      rating: +(Math.random() * (5 - 4) + 4).toFixed(1), // Random rating between 4.0 and 5.0
      featured: false,
    };
    const updatedRecipes = [...recipes, newRecipe];
    updateStorage(updatedRecipes);
    toast({ title: "Success", description: "Recipe added successfully." });
  }, [recipes, toast]);

  const updateRecipe = useCallback((updatedRecipe: Recipe) => {
    const updatedRecipes = recipes.map(r => r.id === updatedRecipe.id ? updatedRecipe : r);
    updateStorage(updatedRecipes);
    toast({ title: "Success", description: "Recipe updated successfully." });
  }, [recipes, toast]);

  const deleteRecipe = useCallback((recipeId: string) => {
    const updatedRecipes = recipes.filter(r => r.id !== recipeId);
    updateStorage(updatedRecipes);
    toast({ title: "Success", description: "Recipe deleted successfully." });
  }, [recipes, toast]);

  const getRecipeById = useCallback((id: string) => {
    return recipes.find(r => r.id === id);
  }, [recipes]);

  return {
    recipes,
    loading,
    addRecipe,
    updateRecipe,
    deleteRecipe,
    getRecipeById,
  };
}

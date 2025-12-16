"use client";

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useRecipes } from '@/hooks/use-recipes';
import { type Recipe } from '@/lib/types';
import RecipeForm from '@/components/RecipeForm';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';

function EditPageSkeleton() {
    return (
        <div className="p-4 space-y-6">
            <Skeleton className="h-6 w-1/3" />
            <Skeleton className="h-10 w-full" />
            <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 space-y-2">
                    <Skeleton className="h-6 w-1/4" />
                    <Skeleton className="h-10 w-full" />
                </div>
                <div className="space-y-2">
                    <Skeleton className="h-6 w-1/2" />
                    <Skeleton className="h-10 w-full" />
                </div>
            </div>
            <div className="space-y-2">
                <Skeleton className="h-6 w-1/4" />
                <Skeleton className="h-10 w-full" />
            </div>
        </div>
    );
}

export default function EditRecipePage() {
    const router = useRouter();
    const params = useParams();
    const { getRecipeById } = useRecipes();
    const [recipe, setRecipe] = useState<Recipe | null>(null);
    const [loading, setLoading] = useState(true);

    const id = Array.isArray(params.id) ? params.id[0] : params.id;

    useEffect(() => {
        if(id) {
            const foundRecipe = getRecipeById(id);
            if (foundRecipe) {
                setRecipe(foundRecipe);
            }
            setLoading(false);
        }
    }, [id, getRecipeById]);

    if (loading) {
        return (
            <div>
                <header className="sticky top-0 z-10 flex items-center p-2 bg-card/80 backdrop-blur-sm border-b">
                     <Skeleton className="h-10 w-10" />
                    <Skeleton className="h-6 w-24 mx-auto" />
                    <Skeleton className="h-8 w-20" />
                </header>
                <EditPageSkeleton />
            </div>
        )
    }

    if (!recipe) {
        return (
            <div className="flex flex-col items-center justify-center h-screen text-center">
                <h2 className="text-2xl font-bold mb-4">Recipe not found</h2>
                <Button onClick={() => router.push('/')}>Go back to Home</Button>
            </div>
        );
    }

    return <RecipeForm recipe={recipe} />;
}

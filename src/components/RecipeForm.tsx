"use client";

import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useRouter } from 'next/navigation';
import { type Recipe, type Ingredient } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { ArrowLeft, Plus, Trash } from 'lucide-react';
import { useRecipes } from '@/hooks/use-recipes';

const recipeFormSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters."),
  category: z.string().min(1, "Category is required."),
  prepTime: z.string().min(1, "Prep time is required."),
  servings: z.coerce.number().min(1, "Servings must be at least 1."),
  imageUrl: z.string().url("Must be a valid URL.").optional().or(z.literal('')),
  imageHint: z.string().optional(),
  ingredients: z.array(z.object({
    name: z.string().min(1, "Ingredient name cannot be empty."),
    quantity: z.string().min(1, "Quantity cannot be empty."),
  })).min(1, "At least one ingredient is required."),
  instructions: z.array(z.object({
    text: z.string().min(1, "Instruction cannot be empty."),
  })).min(1, "At least one instruction is required."),
});

type RecipeFormValues = z.infer<typeof recipeFormSchema>;

interface RecipeFormProps {
  recipe?: Recipe;
}

export default function RecipeForm({ recipe }: RecipeFormProps) {
  const router = useRouter();
  const { addRecipe, updateRecipe } = useRecipes();

  const form = useForm<RecipeFormValues>({
    resolver: zodResolver(recipeFormSchema),
    defaultValues: recipe
      ? {
          ...recipe,
          instructions: recipe.instructions.map(text => ({ text })),
        }
      : {
          name: '',
          category: '',
          prepTime: '',
          servings: 1,
          imageUrl: '',
          imageHint: '',
          ingredients: [{ name: '', quantity: '' }],
          instructions: [{ text: '' }],
        },
  });

  const { fields: ingredientFields, append: appendIngredient, remove: removeIngredient } = useFieldArray({
    control: form.control,
    name: 'ingredients',
  });

  const { fields: instructionFields, append: appendInstruction, remove: removeInstruction } = useFieldArray({
    control: form.control,
    name: 'instructions',
  });

  function onSubmit(data: RecipeFormValues) {
    const recipeData = {
        ...data,
        ingredients: data.ingredients.map(ing => ({ ...ing, id: crypto.randomUUID() })),
        instructions: data.instructions.map(inst => inst.text),
        // use existing image data or generate from hint
        imageUrl: data.imageUrl || `https://picsum.photos/seed/${data.name.replace(/\s+/g, '-')}/600/400`,
        imageHint: data.imageHint || data.name.split(' ').slice(0,2).join(' '),
    };

    if (recipe) {
      updateRecipe({ ...recipe, ...recipeData });
      router.push(`/recipe/${recipe.id}`);
    } else {
      addRecipe(recipeData);
      router.push('/');
    }
  }

  return (
    <div className="flex flex-col h-screen">
       <header className="sticky top-0 z-10 flex items-center p-2 bg-card/80 backdrop-blur-sm border-b">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft />
          <span className="sr-only">Go back</span>
        </Button>
        <h1 className="text-xl font-bold font-headline mx-auto">
          {recipe ? 'Edit Recipe' : 'Add Recipe'}
        </h1>
        <Button form="recipe-form" type="submit" size="sm" className="w-20">
          Save
        </Button>
      </header>

      <Form {...form}>
        <form id="recipe-form" onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 p-4 overflow-y-auto flex-grow">
          <FormField control={form.control} name="name" render={({ field }) => (
            <FormItem>
              <FormLabel>Recipe Name</FormLabel>
              <FormControl><Input placeholder="e.g. Spaghetti Carbonara" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
          <div className="grid grid-cols-3 gap-4">
             <FormField control={form.control} name="category" render={({ field }) => (
                <FormItem className="col-span-2">
                  <FormLabel>Category</FormLabel>
                  <FormControl><Input placeholder="e.g. Main Course" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="servings" render={({ field }) => (
                <FormItem>
                  <FormLabel>Servings</FormLabel>
                  <FormControl><Input type="number" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
          </div>
            <FormField control={form.control} name="prepTime" render={({ field }) => (
            <FormItem>
                <FormLabel>Preparation Time</FormLabel>
                <FormControl><Input placeholder="e.g. 30 mins" {...field} /></FormControl>
                <FormMessage />
            </FormItem>
            )} />

          <div>
            <FormLabel>Ingredients</FormLabel>
            <div className="space-y-2 mt-2">
              {ingredientFields.map((field, index) => (
                <div key={field.id} className="flex items-start gap-2">
                  <FormField control={form.control} name={`ingredients.${index}.quantity`} render={({ field }) => (
                    <FormItem className="w-1/3"><FormControl><Input placeholder="1 cup" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name={`ingredients.${index}.name`} render={({ field }) => (
                    <FormItem className="flex-grow"><FormControl><Input placeholder="Flour" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <Button type="button" variant="ghost" size="icon" onClick={() => removeIngredient(index)} disabled={ingredientFields.length <= 1}>
                    <Trash className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
            <Button type="button" variant="outline" size="sm" onClick={() => appendIngredient({ quantity: '', name: '' })} className="mt-2">
              <Plus className="mr-2 h-4 w-4" /> Add Ingredient
            </Button>
          </div>

          <div>
            <FormLabel>Instructions</FormLabel>
             <div className="space-y-2 mt-2">
                {instructionFields.map((field, index) => (
                    <div key={field.id} className="flex items-start gap-2">
                        <span className="text-sm font-bold pt-2">{index + 1}.</span>
                        <FormField control={form.control} name={`instructions.${index}.text`} render={({ field }) => (
                            <FormItem className="flex-grow">
                                <FormControl><Textarea placeholder="Mix all the dry ingredients..." {...field} rows={2} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <Button type="button" variant="ghost" size="icon" onClick={() => removeInstruction(index)} disabled={instructionFields.length <= 1}>
                            <Trash className="h-4 w-4" />
                        </Button>
                    </div>
                ))}
             </div>
             <Button type="button" variant="outline" size="sm" onClick={() => appendInstruction({ text: '' })} className="mt-2">
              <Plus className="mr-2 h-4 w-4" /> Add Step
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}


# Semua File Proyek Aplikasi Resep

Salin dan tempel konten di bawah ini ke dalam file yang sesuai di komputer lokal Anda untuk membuat ulang proyek ini.

---
### `README.md`
---
```md
npx fix-react2shell-next
# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

```
---
### `apphosting.yaml`
---
```yaml
# Settings to manage and configure a Firebase App Hosting backend.
# https://firebase.google.com/docs/app-hosting/configure

runConfig:
  # Increase this value if you'd like to automatically spin up
  # more instances in response to increased traffic.
  maxInstances: 1

```
---
### `components.json`
---
```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "src/app/globals.css",
    "baseColor": "neutral",
    "cssVariables": true,
    "prefix": ""
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "iconLibrary": "lucide"
}
```
---
### `docs/backend.json`
---
```json
{
  "entities": {
    "Recipe": {
      "$schema": "http://json-schema.org/draft-07/schema#",
      "title": "Recipe",
      "type": "object",
      "description": "Represents a recipe with its ingredients and instructions.",
      "properties": {
        "id": {
          "type": "string",
          "description": "Unique identifier for the Recipe entity."
        },
        "name": {
          "type": "string",
          "description": "Name of the recipe."
        },
        "description": {
          "type": "string",
          "description": "A brief description of the recipe."
        },
        "source": {
          "type": "string",
          "description": "The source of the recipe (e.g., magazine, website)."
        },
        "imageUrl": {
          "type": "string",
          "description": "URI of the recipe image.",
          "format": "uri"
        },
        "imageHint": {
          "type": "string",
          "description": "Hint for AI image generation."
        },
        "featured": {
          "type": "boolean",
          "description": "Whether the recipe is featured."
        },
        "category": {
          "type": "string",
          "description": "Category of the recipe."
        },
        "ingredients": {
          "type": "string",
          "description": "A list of ingredients for the recipe."
        },
        "instructions": {
          "type": "string",
          "description": "Step-by-step instructions for preparing the recipe."
        },
        "createdAt": {
          "type": "string",
          "format": "date-time",
          "description": "The timestamp when the recipe was created."
        },
        "updatedAt": {
          "type": "string",
          "format": "date-time",
          "description": "The timestamp when the recipe was last updated."
        }
      },
      "required": [
        "name"
      ]
    },
    "Category": {
      "$schema": "http://json-schema.org/draft-07/schema#",
      "title": "Category",
      "type": "object",
      "description": "Represents a recipe category.",
      "properties": {
        "id": {
          "type": "string",
          "description": "Unique identifier for the Category entity."
        },
        "name": {
          "type": "string",
          "description": "Name of the category."
        },
        "icon": {
          "type": "string",
          "description": "Name of the lucide-react icon for the category."
        }
      },
      "required": [
        "id",
        "name",
        "icon"
      ]
    },
    "Ingredient": {
      "$schema": "http://json-schema.org/draft-07/schema#",
      "title": "Ingredient",
      "type": "object",
      "description": "Represents a recipe ingredient.",
      "properties": {
        "id": {
          "type": "string",
          "description": "Unique identifier for the Ingredient entity."
        },
        "name": {
          "type": "string",
          "description": "Name of the ingredient."
        },
        "weight": {
          "type": "number",
          "description": "Weight of the ingredient."
        },
        "unit": {
          "type": "string",
          "description": "Unit of measurement for the weight.",
          "enum": [
            "g",
            "kg",
            "ml",
            "L",
            "oz"
          ]
        },
        "price": {
          "type": "number",
          "description": "Price of the ingredient."
        },
        "currency": {
          "type": "string",
          "description": "Currency for the price.",
          "enum": [
            "Rp",
            "$"
          ]
        },
        "stock": {
          "type": "number",
          "description": "Available stock of the ingredient."
        }
      },
      "required": [
        "id",
        "name"
      ]
    }
  },
  "auth": {
    "providers": [
      "anonymous"
    ]
  },
  "firestore": {
    "structure": [
      {
        "path": "/recipes/{recipeId}",
        "definition": {
          "entityName": "Recipe",
          "schema": {
            "$ref": "#/backend/entities/Recipe"
          },
          "description": "Stores all recipes for the application, accessible by anyone.",
          "params": [
            {
              "name": "recipeId",
              "description": "The unique identifier for the recipe."
            }
          ]
        }
      },
      {
        "path": "/categories/{categoryId}",
        "definition": {
          "entityName": "Category",
          "schema": {
            "$ref": "#/backend/entities/Category"
          },
          "description": "Stores all categories for the application, accessible by anyone.",
          "params": [
            {
              "name": "categoryId",
              "description": "The unique identifier for the category."
            }
          ]
        }
      },
      {
        "path": "/ingredients/{ingredientId}",
        "definition": {
          "entityName": "Ingredient",
          "schema": {
            "$ref": "#/backend/entities/Ingredient"
          },
          "description": "Stores all ingredients for the application, accessible by anyone.",
          "params": [
            {
              "name": "ingredientId",
              "description": "The unique identifier for the ingredient."
            }
          ]
        }
      }
    ]
  }
}
```
---
### `firestore.rules`
---
```rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```
---
### `next.config.ts`
---
```ts
import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
```
---
### `package.json`
---
```json
{
  "name": "nextn",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev --turbopack -p 9002",
    "genkit:dev": "genkit start -- tsx src/ai/dev.ts",
    "genkit:watch": "genkit start -- tsx --watch src/ai/dev.ts",
    "build": "NODE_ENV=production next build",
    "start": "next start",
    "lint": "next lint",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "@dnd-kit/core": "^6.1.0",
    "@dnd-kit/sortable": "^8.0.0",
    "@genkit-ai/google-genai": "1.20.0",
    "@genkit-ai/next": "1.20.0",
    "@hookform/resolvers": "^4.1.3",
    "@radix-ui/react-accordion": "^1.2.3",
    "@radix-ui/react-alert-dialog": "^1.1.6",
    "@radix-ui/react-avatar": "^1.1.3",
    "@radix-ui/react-checkbox": "^1.1.4",
    "@radix-ui/react-collapsible": "^1.1.11",
    "@radix-ui/react-dialog": "^1.1.6",
    "@radix-ui/react-dropdown-menu": "^2.1.6",
    "@radix-ui/react-label": "^2.1.2",
    "@radix-ui/react-menubar": "^1.1.6",
    "@radix-ui/react-popover": "^1.1.6",
    "@radix-ui/react-progress": "^1.1.2",
    "@radix-ui/react-radio-group": "^1.2.3",
    "@radix-ui/react-scroll-area": "^1.2.3",
    "@radix-ui/react-select": "^2.1.6",
    "@radix-ui/react-separator": "^1.1.2",
    "@radix-ui/react-slider": "^1.2.3",
    "@radix-ui/react-slot": "^1.2.3",
    "@radix-ui/react-switch": "^1.1.3",
    "@radix-ui/react-tabs": "^1.1.3",
    "@radix-ui/react-toast": "^1.2.6",
    "@radix-ui/react-tooltip": "^1.1.8",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "date-fns": "^3.6.0",
    "dotenv": "^16.5.0",
    "embla-carousel-autoplay": "^8.6.0",
    "embla-carousel-react": "^8.6.0",
    "firebase": "^11.9.1",
    "genkit": "1.20.0",
    "lucide-react": "^0.475.0",
    "next": "15.0.7",
    "patch-package": "^8.0.0",
    "react": "^19.2.3",
    "react-day-picker": "^9.11.3",
    "react-dom": "^19.2.3",
    "react-hook-form": "^7.54.2",
    "react-masonry-css": "^1.0.16",
    "recharts": "^2.15.1",
    "tailwind-merge": "^3.0.1",
    "tailwindcss-animate": "^1.0.7",
    "zod": "^3.24.2"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^19.2.1",
    "@types/react-dom": "^19.2.1",
    "genkit-cli": "1.20.0",
    "postcss": "^8",
    "tailwindcss": "^3.4.1",
    "typescript": "^5"
  }
}
```
---
### `src/ai/dev.ts`
---
```ts
// Flows will be imported for their side effects in this file.

```
---
### `src/ai/genkit.ts`
---
```ts
import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

export const ai = genkit({
  plugins: [googleAI()],
  model: 'googleai/gemini-2.5-flash',
});

```
---
### `src/app/categories/page.tsx`
---
```tsx
'use client';

import { Pencil, Trash2, Plus } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useProducts } from '@/hooks/use-products';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import React, { useState, useMemo } from 'react';
import { useCategories } from '@/hooks/use-categories';
import { type Category, type DisplayCategory } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { iconMap, iconList } from '@/lib/icons';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from '@/hooks/use-toast';
import { Loader } from '@/components/ui/loader';
import { Header } from '@/components/layout/Header';
import { cn } from '@/lib/utils';

const capitalizeWords = (str: string) => {
  return str.replace(/\b\w/g, char => char.toUpperCase());
};

export default function CategoriesPage() {
  const { products, loading: productsLoading, deleteCategory: deleteProductCategory, updateCategory: updateProductCategory } = useProducts();
  const { categories, loading: categoriesLoading, addCategory, deleteCategory, updateCategory } = useCategories();
  const { toast } = useToast();
  
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [editCategoryName, setEditCategoryName] = useState('');
  const [editCategoryIcon, setEditCategoryIcon] = useState('');
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryIcon, setNewCategoryIcon] = useState(iconList[0]);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(null);


  const displayCategories: DisplayCategory[] = useMemo(() => {
    return categories.map(c => ({
      ...c,
      icon: iconMap[c.icon] || iconMap.Archive
    }));
  }, [categories]);

  const getProductCountForCategory = (categoryName: string) => {
    if (categoryName === 'Uncategorized') {
        return products.filter(p => p.category === 'Uncategorized' || !p.category).length;
    }
    return products.filter(p => p.category === categoryName).length;
  };

  const handleDeleteRequest = (category: Category) => {
    setCategoryToDelete(category);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (categoryToDelete) {
        deleteProductCategory(categoryToDelete.name);
        deleteCategory(categoryToDelete.name);
        toast({
            title: "Category Deleted",
            description: `The category "${categoryToDelete.name}" has been deleted.`,
        });
    }
    setIsDeleteDialogOpen(false);
    setCategoryToDelete(null);
  };

  const handleEditClick = (category: Category) => {
    setEditingCategory(category);
    setEditCategoryName(category.name);
    setEditCategoryIcon(category.icon);
    setIsEditDialogOpen(true);
  };

  const handleEditSaveChanges = () => {
    if (editingCategory) {
      const finalNewName = capitalizeWords(editCategoryName.trim());
      if (finalNewName && (finalNewName !== editingCategory.name || editCategoryIcon !== editingCategory.icon)) {
        updateProductCategory(editingCategory.name, finalNewName);
        updateCategory(editingCategory.name, finalNewName, editCategoryIcon);
        toast({
            title: "Category Updated",
            description: `The category "${editingCategory.name}" has been updated to "${finalNewName}".`,
        });
      }
    }
    setEditingCategory(null);
    setEditCategoryName('');
    setEditCategoryIcon('');
    setIsEditDialogOpen(false);
  };

  const handleAddCategory = () => {
    const finalNewName = capitalizeWords(newCategoryName.trim());
    if (finalNewName && !categories.find(c => c.name.toLowerCase() === finalNewName.toLowerCase())) {
        addCategory(finalNewName, newCategoryIcon);
        toast({
            title: "Category Added",
            description: `The category "${finalNewName}" has been created.`,
        });
        setNewCategoryName('');
        setNewCategoryIcon(iconList[0]);
        setIsAddDialogOpen(false);
    }
  }

  const sortedCategories = React.useMemo(() => {
    const uncategorizedCategory = displayCategories.find(c => c.name === 'Uncategorized');
    const otherCategories = displayCategories.filter(c => c.name !== 'Uncategorized');
    
    otherCategories.sort((a, b) => a.name.localeCompare(b.name));
    
    const result: DisplayCategory[] = [];
    result.push(...otherCategories);
    if (uncategorizedCategory) result.push(uncategorizedCategory);

    return result;
  }, [displayCategories]);
  
  const userCategoryCount = useMemo(() => {
    return categories.filter(c => c.name !== 'Uncategorized').length;
  }, [categories]);


  if (productsLoading || categoriesLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader />
      </div>
    );
  }

  return (
    <div data-page="categories">
      <div className="flex flex-col min-h-screen p-6 space-y-8 bg-gray-50">
        <Header
            title="Categories"
            rightAction={
                <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                  <DialogTrigger asChild>
                  <Button variant="ghost" size="icon">
                      <Plus className="h-6 w-6" />
                  </Button>
                  </DialogTrigger>
                  <DialogContent hideCloseButton>
                  <DialogHeader>
                      <DialogTitle>Add New Category</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                      <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="add-name" className="text-right">
                          Name
                      </Label>
                      <Input
                          id="add-name"
                          value={newCategoryName}
                          onChange={(e) => setNewCategoryName(capitalizeWords(e.target.value))}
                          className="col-span-3"
                          placeholder="Category name"
                      />
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="add-icon" className="text-right">
                          Icon
                      </Label>
                      <Select value={newCategoryIcon} onValueChange={setNewCategoryIcon}>
                          <SelectTrigger className="col-span-3">
                          <SelectValue placeholder="Select an icon" />
                          </SelectTrigger>
                          <SelectContent>
                          <div className="grid grid-cols-4 gap-2 p-2">
                              {iconList.map((iconName) => {
                              const IconComponent = iconMap[iconName];
                              return (
                                  <SelectItem key={iconName} value={iconName} className="p-2 justify-center data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground">
                                  <IconComponent className="h-5 w-5" />
                                  </SelectItem>
                              );
                              })}
                          </div>
                          </SelectContent>
                      </Select>
                      </div>
                  </div>
                  <DialogFooter>
                      <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
                      <Button type="submit" onClick={handleAddCategory}>Save</Button>
                  </DialogFooter>
                  </DialogContent>
                </Dialog>
            }
        />

        <div className="space-y-4">
            <div className="text-sm text-gray-500">
                Total <span className="font-bold">{userCategoryCount}</span> categories
            </div>
            {sortedCategories.map((category) => (
            <Card key={category.name} className="p-4 flex items-center justify-between rounded-xl shadow-sm">
                <div className="flex items-center">
                <category.icon className="h-5 w-5 text-[hsl(var(--app-blue))] mr-4" />
                <div>
                    <h2 className="font-semibold text-base">{category.name}</h2>
                    <p className="text-sm text-gray-500">{getProductCountForCategory(category.name)} items</p>
                </div>
                </div>
                {category.name !== 'Uncategorized' && (
                <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="icon" onClick={() => handleEditClick(categories.find(c => c.name === category.name)!)}>
                    <Pencil className="h-5 w-5 text-gray-400" />
                    </Button>
                    <AlertDialog open={isDeleteDialogOpen && categoryToDelete?.name === category.name} onOpenChange={(open) => { if(!open) { setCategoryToDelete(null); } setIsDeleteDialogOpen(open);}}>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="icon" onClick={() => handleDeleteRequest(category)}>
                            <Trash2 className="h-5 w-5 text-red-500" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent className="bg-destructive text-destructive-foreground">
                            <AlertDialogHeader>
                            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                                This will permanently delete this category.
                            </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <Button onClick={() => setIsDeleteDialogOpen(false)} className="bg-transparent text-white border-0 hover:bg-white/20">Cancel</Button>
                              <Button onClick={handleDeleteConfirm} className="bg-white text-black hover:bg-white/90">Delete</Button>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
                )}
            </Card>
            ))}
        </div>

        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
            <DialogContent hideCloseButton>
            <DialogHeader>
                <DialogTitle>Edit Category</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                    Name
                </Label>
                <Input
                    id="name"
                    value={editCategoryName}
                    onChange={(e) => setEditCategoryName(capitalizeWords(e.target.value))}
                    className="col-span-3"
                />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="icon" className="text-right">
                    Icon
                </Label>
                <Select value={editCategoryIcon} onValueChange={setEditCategoryIcon}>
                    <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Select an icon" />
                    </SelectTrigger>
                    <SelectContent>
                    <div className="grid grid-cols-4 gap-2 p-2">
                        {iconList.map((iconName) => {
                        const IconComponent = iconMap[iconName];
                        return (
                            <SelectItem key={iconName} value={iconName} className="p-2 justify-center data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground">
                            <IconComponent className="h-5 w-5" />
                            </SelectItem>
                        );
                        })}
                    </div>
                    </SelectContent>
                </Select>
                </div>
            </div>
            <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
                <Button type="submit" onClick={handleEditSaveChanges}>Save changes</Button>
            </DialogFooter>
            </DialogContent>
        </Dialog>
        </div>
    </div>
  );
}
```
---
### `src/app/globals.css`
---
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 97.6%;
    --foreground: 0 0% 15%;
    --card: 0 0% 100%;
    --card-foreground: 0 0% 15%;
    --popover: 0 0% 100%;
    --popover-foreground: 0 0% 3.9%;
    --primary: 221 83% 53%;
    --primary-foreground: 0 0% 100%;
    --secondary: 240 4.8% 95.9%;
    --secondary-foreground: 240 5.9% 10%;
    --muted: 240 4.8% 95.9%;
    --muted-foreground: 240 3.8% 46.1%;
    --accent: 50 25% 40%;
    --accent-foreground: 9 7% 39%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 98%;
    --border: 0 0% 92%;
    --input: 0 0% 92%;
    --ring: 221 83% 53%;
    --radius: 0.8rem;
    --app-blue: 221 83% 53%;
  }
  .dark {
    --background: 240 10% 3.9%;
    --foreground: 0 0% 98%;
    --card: 240 10% 3.9%;
    --card-foreground: 0 0% 98%;
    --popover: 240 10% 3.9%;
    --popover-foreground: 0 0% 98%;
    --primary: 221 83% 53%;
    --primary-foreground: 0 0% 100%;
    --secondary: 240 3.7% 15.9%;
    --secondary-foreground: 0 0% 98%;
    --muted: 240 3.7% 15.9%;
    --muted-foreground: 240 5% 64.9%;
    --accent: 50 25% 40%;
    --accent-foreground: 9 7% 39%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 0 0% 98%;
    --border: 240 3.7% 15.9%;
    --input: 240 3.7% 15.9%;
    --ring: 221 83% 53%;
    --app-blue: 221 83% 53%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}

@layer utilities {
  .no-scrollbar::-webkit-scrollbar {
    display: none;
  }
  .no-scrollbar {
    -ms-overflow-style: none;  /* IE and Edge */
    scrollbar-width: none;  /* Firefox */
  }
  .no-spinner::-webkit-outer-spin-button,
  .no-spinner::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  .no-spinner {
    -moz-appearance: textfield;
  }
}

@layer utilities {
  @keyframes fade-out {
    from {
      opacity: 1;
    }
    to {
      opacity: 0;
    }
  }

  @keyframes fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes fade-in-rotate {
    from {
      opacity: 0;
      transform: rotate(-180deg);
    }
    to {
      opacity: 1;
      transform: rotate(0);
    }
  }

  .animate-fade-out {
    animation: fade-out 0.3s ease-out forwards;
  }

  .animate-fade-in {
    animation: fade-in 0.3s ease-out forwards;
  }

  .animate-fade-in-rotate {
    animation: fade-in-rotate 0.3s ease-out forwards;
  }
}

/* For react-masonry-css */
.my-masonry-grid {
  display: -webkit-box; /* Not needed if autoprefixing */
  display: -ms-flexbox; /* Not needed if autoprefixing */
  display: flex;
  margin-left: -1rem; /* gutter size offset */
  width: auto;
}
.my-masonry-grid_column {
  padding-left: 1rem; /* gutter size */
  background-clip: padding-box;
}

/* Style your items */
.my-masonry-grid_column > div { /* change div to reference your elements */
  margin-bottom: 1rem;
}
```
---
### `src/app/ingredients/page.tsx`
---
```tsx
'use client';

import { Pencil, Trash2, Plus, ArrowUpDown, ArrowUp, ArrowDown, Search, Minus } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import React, { useState, useMemo } from 'react';
import { type Ingredient, type DisplayIngredient } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from '@/hooks/use-toast';
import { Loader } from '@/components/ui/loader';
import { useIngredients } from '@/hooks/use-ingredients';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Header } from '@/components/layout/Header';

const units = ['g', 'kg', 'ml', 'L', 'oz', 'pcs'];
const currencies = ['Rp', '$'];

const capitalizeWords = (str: string) => {
  if (!str) return '';
  return str.replace(/\b\w/g, char => char.toUpperCase());
};

type SortKey = 'name' | 'price' | 'stock';
type SortDirection = 'asc' | 'desc';

export default function IngredientsPage() {
  const { ingredients, loading, addIngredient, deleteIngredient, updateIngredient } = useIngredients();
  const { toast } = useToast();
  
  const [editingIngredient, setEditingIngredient] = useState<Ingredient | null>(null);
  const [editIngredientData, setEditIngredientData] = useState<Partial<Ingredient>>({});
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [searchQuery, setSearchQuery] = useState('');

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newIngredientData, setNewIngredientData] = useState<Partial<Ingredient>>({
    unit: 'g',
    currency: 'Rp',
    stock: 0,
  });
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [ingredientToDelete, setIngredientToDelete] = useState<Ingredient | null>(null);
  const [isSortMenuOpen, setIsSortMenuOpen] = useState(false);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
    setIsSortMenuOpen(false);
  };

  const formatNumber = (num: number | undefined | null) => {
    if (num === null || num === undefined) return '';
    return num.toLocaleString('de-DE');
  };

  const parseNumber = (str: string) => {
    const parsed = parseFloat(str.replace(/\./g, '').replace(',', '.'));
    return isNaN(parsed) ? undefined : parsed;
  };

  const handleNumericChange = (setter: React.Dispatch<React.SetStateAction<Partial<Ingredient>>>, field: keyof Ingredient) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const numericValue = parseNumber(value);
    
    if (value === '' || (numericValue !== undefined && !isNaN(numericValue))) {
        setter(d => ({ ...d, [field]: numericValue }));
    }
  };

  const handleStockButton = (setter: React.Dispatch<React.SetStateAction<Partial<Ingredient>>>, amount: number) => {
    setter(d => ({...d, stock: Math.max(0, (d.stock || 0) + amount)}));
  }

  const handleNameChange = (setter: React.Dispatch<React.SetStateAction<Partial<Ingredient>>>) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setter(d => ({ ...d, name: capitalizeWords(e.target.value) }));
  };

  const calculatePricePerUnit = (data: Partial<Ingredient>): string | null => {
    if (data.price && data.weight && data.unit && data.currency) {
      const { price, weight, unit, currency } = data;
      let baseWeight = weight;
      let baseUnit = unit;

      if (unit === 'kg') {
        baseWeight *= 1000;
        baseUnit = 'g';
      } else if (unit === 'L') {
        baseWeight *= 1000;
        baseUnit = 'ml';
      } else if (unit === 'oz') {
        baseWeight *= 28.35; // Approximation
        baseUnit = 'g';
      }

      if (baseWeight > 0) {
        const pricePerBaseUnit = price / baseWeight;
        const displayUnit = baseUnit;
        if (unit === 'pcs') {
          return `${currency} ${price.toLocaleString('de-DE', { maximumFractionDigits: 0 })} / pcs`;
        }
        return `${currency} ${pricePerBaseUnit.toLocaleString('de-DE', { maximumFractionDigits: 0 })} / ${displayUnit}`;
      }
    }
    return null;
  };

  const calculateNetValue = (data: Partial<Ingredient>): string | null => {
    if (data.price && data.weight && data.stock && data.currency) {
      const { price, weight, stock, currency } = data;
      if (weight > 0) {
        const netValue = (price / weight) * stock;
        return `${currency} ${netValue.toLocaleString('de-DE', { maximumFractionDigits: 0 })}`;
      }
    }
    return null;
  };

  const editPricePerUnit = useMemo(() => calculatePricePerUnit(editIngredientData), [editIngredientData]);
  const newPricePerUnit = useMemo(() => calculatePricePerUnit(newIngredientData), [newIngredientData]);
  
  const editNetValue = useMemo(() => calculateNetValue(editIngredientData), [editIngredientData]);
  const newNetValue = useMemo(() => calculateNetValue(newIngredientData), [newIngredientData]);

  const displayIngredients: DisplayIngredient[] = useMemo(() => {
    return ingredients.map(i => ({
      ...i,
    }));
  }, [ingredients]);

  const handleDeleteRequest = (ingredient: Ingredient) => {
    setIngredientToDelete(ingredient);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (ingredientToDelete) {
      deleteIngredient(ingredientToDelete.name);
      toast({
          title: "Ingredient Deleted",
          description: `The ingredient "${ingredientToDelete.name}" has been deleted.`,
      });
    }
    setIsDeleteDialogOpen(false);
    setIngredientToDelete(null);
  };


  const handleEditClick = (ingredient: Ingredient) => {
    setEditingIngredient(ingredient);
    setEditIngredientData(ingredient);
    setIsEditDialogOpen(true);
  };

  const handleEditSaveChanges = () => {
    if (editingIngredient && editIngredientData.name) {
      const finalData = { ...editIngredientData, name: capitalizeWords(editIngredientData.name.trim()) };
      updateIngredient(editingIngredient.name, finalData);
      toast({
          title: "Ingredient Updated",
          description: `The ingredient "${editingIngredient.name}" has been updated.`,
      });
    }
    setEditingIngredient(null);
    setEditIngredientData({});
    setIsEditDialogOpen(false);
  };
  
  const handleAddIngredient = () => {
    const { name, weight, unit, price, currency, stock } = newIngredientData;
    const finalNewName = name?.trim();
    if (finalNewName && !ingredients.find(i => i.name.toLowerCase() === finalNewName.toLowerCase())) {
        const ingredientToAdd = {
          name: finalNewName,
          weight: weight === undefined ? null : weight,
          unit: unit === undefined ? null : unit,
          price: price === undefined ? null : price,
          currency: currency === undefined ? null : currency,
          stock: stock === undefined ? null : stock,
        };
        addIngredient(ingredientToAdd);
        toast({
            title: "Ingredient Added",
            description: `The ingredient "${finalNewName}" has been created.`,
        });
        setNewIngredientData({ unit: 'g', currency: 'Rp', stock: 0 });
        setIsAddDialogOpen(false);
    }
  }

  const sortedIngredients = useMemo(() => {
    return [...displayIngredients]
      .filter(ingredient => 
        ingredient.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .sort((a, b) => {
        const dir = sortDirection === 'asc' ? 1 : -1;
        if (sortKey === 'name') {
          return a.name.localeCompare(b.name) * dir;
        }
        if (sortKey === 'price') {
          return ((a.price ?? 0) - (b.price ?? 0)) * dir;
        }
        if (sortKey === 'stock') {
            return ((a.stock ?? 0) - (b.stock ?? 0)) * dir;
        }
        return 0;
      });
  }, [displayIngredients, sortKey, sortDirection, searchQuery]);


  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader />
      </div>
    );
  }

  const renderIngredientDetails = (ingredient: DisplayIngredient) => {
    const details = [];
    if (ingredient.weight && ingredient.unit) {
      details.push(`${formatNumber(ingredient.weight)} ${ingredient.unit}`);
    }
    if (ingredient.price && ingredient.currency) {
      details.push(`${ingredient.currency} ${formatNumber(ingredient.price)}`);
    }
    return details.join(' - ');
  }

  return (
    <div data-page="ingredients">
      <div className="flex flex-col min-h-screen p-6 space-y-8 bg-gray-50">
        <Header 
          title="Ingredients"
          rightAction={
              <div className="flex items-center space-x-2">
                <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <Plus className="h-6 w-6" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent hideCloseButton>
                    <DialogHeader>
                      <DialogTitle>Add New Ingredient</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="add-name" className="text-right">Name</Label>
                        <Input id="add-name" value={newIngredientData.name || ''} onChange={handleNameChange(setNewIngredientData)} className="col-span-3" placeholder="Ingredient name" />
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="add-weight" className="text-right">Weight</Label>
                        <div className="grid grid-cols-5 col-span-3 gap-2">
                          <Input id="add-weight" type="text" value={formatNumber(newIngredientData.weight)} onChange={handleNumericChange(setNewIngredientData, 'weight')} className="col-span-3 no-spinner" placeholder="e.g. 100" />
                          <Select value={newIngredientData.unit} onValueChange={(v) => setNewIngredientData(d => ({ ...d, unit: v as any}))}>
                            <SelectTrigger className="col-span-2"><SelectValue /></SelectTrigger>
                            <SelectContent position="popper">{units.map(u => <SelectItem key={u} value={u}>{u}</SelectItem>)}</SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="add-price" className="text-right">Price</Label>
                        <div className="grid grid-cols-5 col-span-3 gap-2">
                           <Input id="add-price" type="text" value={formatNumber(newIngredientData.price)} onChange={handleNumericChange(setNewIngredientData, 'price')} className="col-span-3 no-spinner" placeholder="e.g. 10.99" />
                          <Select value={newIngredientData.currency} onValueChange={(v) => setNewIngredientData(d => ({ ...d, currency: v as any}))}>
                            <SelectTrigger className="col-span-2"><SelectValue /></SelectTrigger>
                            <SelectContent position="popper">{currencies.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="add-stock" className="text-right">Stock</Label>
                        <div className="col-span-3 flex items-center justify-between gap-2">
                          <Button variant="ghost" size="icon" className="h-10 w-10 bg-gray-300 text-gray-800 flex-shrink-0" onClick={() => handleStockButton(setNewIngredientData, -1)}>
                              <Minus className="h-4 w-4" />
                          </Button>
                          <div className="relative flex-grow-0 w-20">
                            <Input id="add-stock" type="text" value={formatNumber(newIngredientData.stock)} onChange={handleNumericChange(setNewIngredientData, 'stock')} className="no-spinner text-center w-full" />
                            {newIngredientData.unit && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">{newIngredientData.unit}</span>}
                          </div>
                          <Button variant="ghost" size="icon" className="h-10 w-10 bg-gray-300 text-gray-800 flex-shrink-0" onClick={() => handleStockButton(setNewIngredientData, 1)}>
                              <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="flex justify-between items-start gap-2">
                        <div className="border rounded-md p-2 flex-1">
                            <p className="text-xs text-muted-foreground">Price per unit</p>
                            <p className="font-bold">{newPricePerUnit || '-'}</p>
                        </div>
                        <div className="border rounded-md p-2 flex-1">
                            <p className="text-xs text-muted-foreground">Net Value</p>
                            <p className="font-bold">{newNetValue || '-'}</p>
                        </div>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
                      <Button type="submit" onClick={handleAddIngredient}>Save</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
          }
        />

        <div className="flex items-center gap-2 -mt-4">
          <div className="relative flex-grow flex items-center bg-white rounded-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
            <Input 
              placeholder="Search ingredients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-gray-400 placeholder:text-sm"
            />
          </div>
          <DropdownMenu open={isSortMenuOpen} onOpenChange={setIsSortMenuOpen}>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <ArrowUpDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Sort by</DropdownMenuLabel>
              <DropdownMenuItem onSelect={() => handleSort('name')} className={cn(sortKey === 'name' && 'font-bold text-primary')}>
                {sortKey === 'name' ? (
                    sortDirection === 'asc' ? <ArrowUp className="h-4 w-4 mr-2" /> : <ArrowDown className="h-4 w-4 mr-2" />
                ) : <div className="w-6 mr-2" />}
                Name
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={() => handleSort('price')} className={cn(sortKey === 'price' && 'font-bold text-primary')}>
                {sortKey === 'price' ? (
                    sortDirection === 'asc' ? <ArrowUp className="h-4 w-4 mr-2" /> : <ArrowDown className="h-4 w-4 mr-2" />
                ) : <div className="w-6 mr-2" />}
                Price
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={() => handleSort('stock')} className={cn(sortKey === 'stock' && 'font-bold text-primary')}>
                {sortKey === 'stock' ? (
                    sortDirection === 'asc' ? <ArrowUp className="h-4 w-4 mr-2" /> : <ArrowDown className="h-4 w-4 mr-2" />
                ) : <div className="w-6 mr-2" />}
                Stock
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="space-y-4">
          {sortedIngredients.map((ingredient) => (
            <Card key={ingredient.id} className="p-4 flex items-center justify-between rounded-xl shadow-sm">
              <div className="flex items-center">
                <div className="flex-grow">
                  <h2 className="font-semibold text-base">{ingredient.name}</h2>
                  <p className="text-sm text-gray-500">{renderIngredientDetails(ingredient)}</p>
                   {ingredient.stock !== undefined && (
                    <p className="text-sm text-gray-800 font-bold">
                      Stock: {formatNumber(ingredient.stock)} {ingredient.unit}
                    </p>
                  )}
                </div>
              </div>
                <div className="flex items-center space-x-0.5">
                    <Button variant="ghost" size="icon" onClick={() => handleEditClick(ingredients.find(i => i.id === ingredient.id)!)}>
                      <Pencil className="h-4 w-4 text-gray-400" />
                    </Button>
                    <AlertDialog open={isDeleteDialogOpen && ingredientToDelete?.id === ingredient.id} onOpenChange={(open) => { if(!open) { setIngredientToDelete(null); } setIsDeleteDialogOpen(open);}}>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="icon" onClick={() => handleDeleteRequest(ingredient)}>
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent className="bg-destructive text-destructive-foreground">
                          <AlertDialogHeader>
                          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                              This will permanently delete this ingredient.
                          </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <Button onClick={() => setIsDeleteDialogOpen(false)} className="bg-transparent text-white border-0 hover:bg-white/20">Cancel</Button>
                            <Button onClick={handleDeleteConfirm} className="bg-white text-black hover:bg-white/90">Delete</Button>
                          </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                </div>
            </Card>
          ))}
        </div>
        
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent hideCloseButton>
            <DialogHeader>
              <DialogTitle>Edit Ingredient</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-name" className="text-right">Name</Label>
                <Input id="edit-name" value={editIngredientData.name || ''} onChange={handleNameChange(setEditIngredientData)} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-weight" className="text-right">Weight</Label>
                <div className="grid grid-cols-5 col-span-3 gap-2">
                  <Input id="edit-weight" type="text" value={formatNumber(editIngredientData.weight)} onChange={handleNumericChange(setEditIngredientData, 'weight')} className="col-span-3 no-spinner" />
                  <Select value={editIngredientData.unit} onValueChange={(v) => setEditIngredientData(d => ({...d, unit: v as any}))}>
                    <SelectTrigger className="col-span-2"><SelectValue /></SelectTrigger>
                    <SelectContent position="popper">{units.map(u => <SelectItem key={u} value={u}>{u}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-price" className="text-right">Price</Label>
                <div className="grid grid-cols-5 col-span-3 gap-2">
                  <Input id="edit-price" type="text" value={formatNumber(editIngredientData.price)} onChange={handleNumericChange(setEditIngredientData, 'price')} className="col-span-3 no-spinner" />
                  <Select value={editIngredientData.currency} onValueChange={(v) => setEditIngredientData(d => ({ ...d, currency: v as any}))}>
                    <SelectTrigger className="col-span-2"><SelectValue /></SelectTrigger>
                    <SelectContent position="popper">{currencies.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-stock" className="text-right">Stock</Label>
                <div className="col-span-3 flex items-center justify-between gap-2">
                    <Button variant="ghost" size="icon" className="h-10 w-10 bg-gray-300 text-gray-800 flex-shrink-0" onClick={() => handleStockButton(setEditIngredientData, -1)}>
                        <Minus className="h-4 w-4" />
                    </Button>
                    <div className="relative flex-grow-0 w-20">
                      <Input id="edit-stock" type="text" value={formatNumber(editIngredientData.stock)} onChange={handleNumericChange(setEditIngredientData, 'stock')} className="no-spinner text-center w-full" />
                      {editIngredientData.unit && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">{editIngredientData.unit}</span>}
                    </div>
                    <Button variant="ghost" size="icon" className="h-10 w-10 bg-gray-300 text-gray-800 flex-shrink-0" onClick={() => handleStockButton(setEditIngredientData, 1)}>
                        <Plus className="h-4 w-4" />
                    </Button>
                </div>
              </div>
              <div className="flex justify-between items-start gap-2">
                <div className="border rounded-md p-2 flex-1">
                    <p className="text-xs text-muted-foreground">Price per unit</p>
                    <p className="font-bold">{editPricePerUnit || '-'}</p>
                </div>
                <div className="border rounded-md p-2 flex-1">
                    <p className="text-xs text-muted-foreground">Net Value</p>
                    <p className="font-bold">{editNetValue || '-'}</p>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
              <Button type="submit" onClick={handleEditSaveChanges}>Save changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
```
---
### `src/app/layout.tsx`
---
```tsx
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Manrope, Playfair_Display } from 'next/font/google';
import { FirebaseClientProvider } from '@/firebase';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair-display',
});

export const metadata: Metadata = {
  title: 'dishbin',
  description: 'Find the Best Recipes.',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body 
        className={`${manrope.variable} ${playfairDisplay.variable} font-body antialiased`}
      >
        <FirebaseClientProvider>
          <div className="bg-background">
              <main className="relative mx-auto flex min-h-screen w-full max-w-md flex-col overflow-hidden bg-transparent">
                <div className="flex-grow">{children}</div>
                <footer className="w-full p-4 text-center text-xs text-muted-foreground">
                  DishBin v1.01.2026
                </footer>
              </main>
          </div>
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
```
---
### `src/app/page.tsx`
---
```tsx
'use client';

import { useState, useMemo, Fragment } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Utensils, Camera, Plus, ChevronRight, Blinds } from 'lucide-react';
import { useProducts } from '@/hooks/use-products';
import { useCategories } from '@/hooks/use-categories';
import { type Product } from '@/lib/types';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay";
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Loader } from '@/components/ui/loader';
import { Header } from '@/components/layout/Header';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { ActionMenu } from '@/components/layout/ActionMenu';
import { useHydrated } from '@/hooks/use-hydrated';
import { Bookmark } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  const { products, newestProducts, featuredProducts, toggleFavorite, deleteProduct, loading: productsLoading } =
    useProducts();
  const { categories, loading: categoriesLoading } = useCategories();
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  const { toast } = useToast();
  const isHydrated = useHydrated();

  const formatTwoDigits = (num: number) => num.toString().padStart(2, '0');

  const filteredProducts = useMemo(() => {
    let results = products;
    
    if (searchQuery) {
      results = results.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    
    return results;

  }, [products, searchQuery]);

  const handleDelete = (id: string) => {
    const product = products.find(p => p.id === id);
    if (product) {
        deleteProduct(id);
        toast({
            title: 'Recipe Deleted',
            description: `${product.name} has been successfully deleted.`,
        });
    }
  };


  if (productsLoading || categoriesLoading || !isHydrated) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader />
      </div>
    );
  }

  const showSearchResults = searchQuery.length > 0;

  if (products.length === 0 && !showSearchResults) {
    return (
      <div data-page="home-empty" className="flex flex-col min-h-screen">
        <div className="p-6">
          <Header onSearch={(q) => {
            setSearchQuery(q);
          }} />
        </div>
        <div className="flex-1 flex flex-col items-center justify-center -mt-16">
          <Button onClick={() => router.push('/recipes/new')}>
            <Plus className="h-4 w-4 mr-2"/>
            Make new recipe
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div data-page="home">
      <div className="flex flex-col min-h-screen p-6 space-y-8">
        <Header onSearch={(q) => {
          setSearchQuery(q);
        }} />

        {showSearchResults && (
          <Card className="p-4 space-y-2 -mt-4">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product, index) => (
                <Fragment key={product.id}>
                  <div onClick={() => router.push(`/recipes/${product.id}`)} className="cursor-pointer p-2 rounded-md">
                    <p className="font-semibold">{product.name}</p>
                    <p className="text-xs text-gray-500">{product.category}</p>
                  </div>
                  {index < filteredProducts.length - 1 && <Separator />}
                </Fragment>
              ))
            ) : (
              <p className="text-gray-500 text-center">No recipes found.</p>
            )}
          </Card>
        )}

        <div className={cn(showSearchResults ? 'hidden' : 'block')}>
          <section>
            <h1 className="font-serif text-4xl text-foreground/90">
              Find the
              <br />
              <span className="font-bold">Best Recipes.</span>
            </h1>
          </section>

          {featuredProducts.length > 0 && (
            <section className='mt-8'>
              <Carousel
                opts={{ align: 'start', loop: featuredProducts.length > 1 }}
                plugins={featuredProducts.length > 1 ? [Autoplay({ delay: 3000, stopOnInteraction: true })] : []}
                className="w-full"
              >
                <CarouselContent>
                  {featuredProducts.map((product) => (
                    <CarouselItem key={product.id}>
                      <FeaturedBannerCard product={product} />
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </Carousel>
            </section>
          )}

          <section className='mt-4'>
            <Card className="w-full p-4 rounded-2xl bg-white shadow-sm">
                <div className="flex justify-between items-start">
                    <div className="flex-1 text-left">
                        <div className="flex flex-col items-start">
                          <Blinds className='w-4 h-4 text-gray-400' />
                          <p className="text-sm text-gray-500">Categories</p>
                        </div>
                        <p className="font-normal text-6xl mt-10">{formatTwoDigits(categories.length)}</p>
                    </div>
                    <div className="w-px h-20 bg-gray-200 mx-4 self-center"></div>
                    <div className="flex-1 text-right">
                        <div className="flex flex-col items-end">
                          <Utensils className='w-4 h-4 text-gray-400' />
                          <p className="text-sm text-gray-500">Recipes</p>
                        </div>
                        <p className="font-normal text-6xl mt-10">{formatTwoDigits(products.length)}</p>
                    </div>
                </div>
            </Card>
          </section>

          <section className='mt-8'>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold font-serif">New In</h2>
              <Link href="/recipes" passHref>
                <Button variant="ghost" size="icon" className="text-foreground">
                  <ChevronRight className="h-6 w-6" />
                </Button>
              </Link>
            </div>
            <Carousel
              opts={{ align: 'start', loop: false }}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {newestProducts.map((product) => (
                  <CarouselItem key={product.id} className="basis-1/2 pl-4">
                    <ProductCard product={product} onToggleFavorite={toggleFavorite} onDelete={handleDelete} />
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </section>
          <div className="pb-8"></div>
        </div>
      </div>
    </div>
  );
}

function ProductCard({
  product,
  onToggleFavorite,
  onDelete,
}: {
  product: Product;
  onToggleFavorite: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const router = useRouter();
  
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onToggleFavorite(product.id);
  };
  
  const handleCardClick = () => {
    router.push(`/recipes/${product.id}`);
  };

  return (
    <>
      <div onClick={handleCardClick} className="cursor-pointer h-full">
        <Card className="bg-white rounded-2xl p-3 shadow-sm relative overflow-visible flex flex-col h-full">
          <div className="bg-gray-100 rounded-xl mb-3 aspect-square relative flex items-center justify-center">
            {product.imageUrl ? (
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                className="object-cover rounded-xl"
                data-ai-hint={product.imageHint}
              />
            ) : (
              <Camera className="h-10 w-10 text-gray-300" />
            )}
            <div
              className="absolute top-2 right-2 z-10 h-6 w-6 cursor-pointer"
              onClick={handleFavoriteClick}
            >
              <Bookmark
                className={cn(
                  'h-full w-full transition-colors',
                  product.featured
                    ? 'fill-destructive stroke-white'
                    : 'fill-white stroke-black'
                )}
                strokeWidth={1.5}
              />
            </div>
          </div>
          <div className="flex-grow flex flex-col justify-between min-h-[5rem]">
            <div>
              <h3 className="font-bold text-sm line-clamp-2">{product.name}</h3>
              <p className="text-xs text-gray-500 truncate">{product.category}</p>
            </div>
          </div>
           <div className="absolute bottom-1 right-1 z-10">
              <ActionMenu product={product} onDelete={onDelete} />
            </div>
        </Card>
      </div>
    </>
  );
}

function FeaturedBannerCard({ product }: { product: Product; }) {
  const router = useRouter();

  const handleCardClick = () => {
    router.push(`/recipes/${product.id}`);
  };
  
  return (
    <div onClick={handleCardClick} className="cursor-pointer">
      <div className="bg-white rounded-2xl overflow-hidden">
        <div className="relative aspect-video">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
              data-ai-hint={product.imageHint}
            />
          ) : (
            <div className="w-full h-full bg-gray-100 flex items-center justify-center">
              <Camera className="h-10 w-10 text-gray-300" />
            </div>
          )}
        </div>
        <div className="py-4 bg-background">
          <h3 className="font-serif font-bold text-xl">{product.name}</h3>
          <p className="text-sm text-gray-500">{product.category}</p>
          <p className="text-sm text-gray-500 mt-1 line-clamp-4">{product.description}</p>
        </div>
      </div>
    </div>
  );
}
```
---
### `src/app/recipes/[id]/edit/page.tsx`
---
```tsx
'use client';

import React, { useState, useRef, ChangeEvent, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { ChevronLeft, Camera, Plus, Trash2, X, GripVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useCategories } from '@/hooks/use-categories';
import { useProducts } from '@/hooks/use-products';
import { useToast } from '@/hooks/use-toast';
import { type Product, type RecipeIngredientItem } from '@/lib/types';
import Image from 'next/image';
import { Label } from '@/components/ui/label';
import { iconMap, iconList } from '@/lib/icons';
import { Loader } from '@/components/ui/loader';
import { cn } from '@/lib/utils';
import { useIngredients } from '@/hooks/use-ingredients';
import { Separator } from '@/components/ui/separator';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';


const capitalizeWords = (str: string) => {
  if (!str) return '';
  return str.replace(/\b\w/g, char => char.toUpperCase());
};

const SEPARATOR_VALUE = '--- Separator ---';

// Helper function to generate a unique client-side ID
const generateClientSideId = () => `${Date.now()}-${Math.random()}`;

function SortableIngredientItem({ ingredient, index, onIngredientChange, onRemoveIngredient, allIngredients, children }: { ingredient: RecipeIngredientItem, index: number, onIngredientChange: (index: number, field: keyof RecipeIngredientItem, value: string) => void, onRemoveIngredient: (index: number) => void, allIngredients: any[], children: React.ReactNode}) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
    } = useSortable({id: ingredient.id});
    
    const style = {
        transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
        transition,
    };

    return (
        <div ref={setNodeRef} style={style} className="flex items-center space-x-2">
            <Button variant="ghost" size="icon" {...attributes} {...listeners} className="cursor-grab touch-none bg-gray-100 rounded-md">
                <GripVertical className="h-5 w-5 text-gray-400" />
            </Button>
            {children}
        </div>
    );
}

function SortableInstructionItem({ step, index, onInstructionChange, onRemoveInstruction, children }: { step: string, index: number, onInstructionChange: (index: number, value: string) => void, onRemoveInstruction: (index: number) => void, children: React.ReactNode}) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
    } = useSortable({id: `instruction-${index}`});
    
    const style = {
        transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
        transition,
    };

    return (
        <div ref={setNodeRef} style={style} className="flex items-start space-x-2">
            <Button variant="ghost" size="icon" {...attributes} {...listeners} className="cursor-grab mt-1 touch-none bg-gray-100 rounded-md">
                <GripVertical className="h-5 w-5 text-gray-400" />
            </Button>
            {children}
        </div>
    );
}


export default function EditRecipePage() {
  const router = useRouter();
  const params = useParams();
  const { id: recipeId } = params;

  const { categories, addCategory: addNewCategoryHook } = useCategories();
  const { products: allProducts, updateProduct, deleteProduct } = useProducts();
  const { ingredients: allIngredients, loading: ingredientsLoading } = useIngredients();
  const { toast } = useToast();

  const [product, setProduct] = useState<Product | null>(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [recipeIngredients, setRecipeIngredients] = useState<RecipeIngredientItem[]>([]);
  const [instructions, setInstructions] = useState<string[]>([]);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [yieldPerPortion, setYieldPerPortion] = useState<number | undefined>();
  const [cookingTime, setCookingTime] = useState<number | undefined>();
  const [ovenTemperature, setOvenTemperature] = useState<number | undefined>();


  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isAddCategoryOpen, setIsAddCategoryOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryIcon, setNewCategoryIcon] = useState(iconList[0]);
  const [errors, setErrors] = useState<{ name?: boolean }>({});
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        delay: 100,
        tolerance: 5,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 100,
        tolerance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    if (typeof recipeId === 'string' && allProducts.length > 0) {
      const productToEdit = allProducts.find(p => p.id === recipeId);
      if (productToEdit) {
        setProduct(productToEdit);
        setName(productToEdit.name);
        setDescription(productToEdit.description || '');
        setCategory(productToEdit.category || '');
        // Ensure all ingredients have a unique, stable client-side ID
        const ingredientsWithClientIds = (productToEdit.ingredients || []).map(ing => ({
          ...ing,
          id: ing.id || generateClientSideId(),
        }));
        setRecipeIngredients(Array.isArray(ingredientsWithClientIds) ? ingredientsWithClientIds : []);

        if(Array.isArray(productToEdit.instructions)) {
          setInstructions(productToEdit.instructions);
        } else if (typeof productToEdit.instructions === 'string') {
          setInstructions(productToEdit.instructions.split('\n').filter(s => s.trim() !== ''));
        } else {
          setInstructions([]);
        }
        setImagePreview(productToEdit.imageUrl || null);
        setYieldPerPortion(productToEdit.yieldPerPortion ?? undefined);
        setCookingTime(productToEdit.cookingTime ?? undefined);
        setOvenTemperature(productToEdit.ovenTemperature ?? undefined);
      } else {
        toast({
          variant: 'destructive',
          title: 'Recipe not found',
        });
        router.push('/recipes');
      }
    }
  }, [recipeId, allProducts, router, toast]);

  const nettWeight = useMemo(() => {
    const convertToGrams = (quantity: string, unit: string): number => {
        const numericQuantity = parseFloat(quantity);
        if (isNaN(numericQuantity)) return 0;

        switch (unit.toLowerCase()) {
            case 'kg': return numericQuantity * 1000;
            case 'l': return numericQuantity * 1000; // Simplified conversion
            case 'g': return numericQuantity;
            case 'ml': return numericQuantity; // Simplified conversion
            case 'oz': return numericQuantity * 28.35;
            default: return 0; // pcs, etc.
        }
    };

    return recipeIngredients.reduce((total, ingredient) => {
        if (ingredient.name === SEPARATOR_VALUE) return total;
        return total + convertToGrams(ingredient.quantity, ingredient.unit);
    }, 0);
  }, [recipeIngredients]);

  const totalServings = useMemo(() => {
    if (!nettWeight || !yieldPerPortion || yieldPerPortion <= 0) {
      return 0;
    }
    return Math.ceil(nettWeight / yieldPerPortion);
  }, [nettWeight, yieldPerPortion]);


  function handleIngredientsDragEnd(event: DragEndEvent) {
    const {active, over} = event;
    
    if (active.id !== over?.id) {
      setRecipeIngredients((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over!.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  }
  
  function handleInstructionsDragEnd(event: DragEndEvent) {
    const {active, over} = event;
    
    if (active.id !== over?.id) {
      setInstructions((items) => {
        const oldIndex = items.findIndex((_, index) => `instruction-${index}` === active.id);
        const newIndex = items.findIndex((_, index) => `instruction-${index}` === over!.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  }

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 1024 * 1024) { // 1MB limit
        toast({
          variant: "destructive",
          title: "File Too Large",
          description: "Image size cannot exceed 1MB. Please choose a smaller file.",
        });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setImagePreview(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    if (!product) return;

    setErrors({});
    if (!name) {
      setErrors({ name: true });
      toast({
        variant: 'destructive',
        title: 'Form Incomplete',
        description: 'Please fill out recipe name.',
      });
      return;
    }
    
    setIsSaving(true);
    try {
      const updatedRecipe: Partial<Product> = {
        name: capitalizeWords(name),
        description,
        category,
        ingredients: recipeIngredients,
        instructions: instructions.filter(step => step.trim() !== ''),
        imageUrl: imagePreview || '',
        yieldPerPortion: yieldPerPortion ?? null,
        cookingTime: cookingTime ?? null,
        ovenTemperature: ovenTemperature ?? null,
      };

      await updateProduct(product.id, updatedRecipe);

      toast({
        title: 'Recipe Updated',
        description: `${name} has been successfully updated.`,
      });

      router.push(`/recipes/${product.id}`);

    } catch(error) {
      console.error("Error updating recipe:", error);
      toast({
        variant: 'destructive',
        title: 'Update Failed',
        description: 'Could not update the recipe. Please try again.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = () => {
    if (!product) return;
    deleteProduct(product.id);
    toast({
      title: 'Recipe Deleted',
      description: `${name} has been successfully deleted.`,
    });
    router.push('/recipes');
    setIsDeleteDialogOpen(false);
  };

  const handleAddCategory = () => {
    const finalNewName = capitalizeWords(newCategoryName.trim());
    if (finalNewName && !categories.find(c => c.name.toLowerCase() === finalNewName.toLowerCase())) {
        addNewCategoryHook(finalNewName, newCategoryIcon);
        toast({
            title: "Category Added",
            description: `The category "${finalNewName}" has been created.`,
        });
        setNewCategoryName('');
        setNewCategoryIcon(iconList[0]);
        setCategory(finalNewName);
        setIsAddCategoryOpen(false);
    }
  };
  
  const handleRemoveImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };
  
  const handleAddIngredient = () => {
    setRecipeIngredients([...recipeIngredients, { id: generateClientSideId(), name: '', quantity: '', unit: '' }]);
  };

  const handleIngredientChange = (index: number, field: keyof RecipeIngredientItem, value: string) => {
    const newIngredients = [...recipeIngredients];
    (newIngredients[index] as any)[field] = value;
    
    if (field === 'name') {
      if (value === SEPARATOR_VALUE) {
        newIngredients[index].unit = '';
        newIngredients[index].quantity = '';
      } else {
        const selectedIngredient = allIngredients.find(ing => ing.name === value);
        if (selectedIngredient) {
          newIngredients[index].unit = selectedIngredient.unit || '';
        }
      }
    }
    
    setRecipeIngredients(newIngredients);
  };
  
  const handleRemoveIngredient = (index: number) => {
    const newIngredients = recipeIngredients.filter((_, i) => i !== index);
    setRecipeIngredients(newIngredients);
  };

  const handleInstructionChange = (index: number, value: string) => {
    const newInstructions = [...instructions];
    newInstructions[index] = value;
    setInstructions(newInstructions);
  };

  const handleAddInstruction = () => {
    setInstructions([...instructions, '']);
  };

  const handleRemoveInstruction = (index: number) => {
    const newInstructions = instructions.filter((_, i) => i !== index);
    setInstructions(newInstructions);
  };

  const sortedIngredients = useMemo(() => {
    const separatorOption = { id: SEPARATOR_VALUE, name: SEPARATOR_VALUE };
    const sorted = [...allIngredients].sort((a, b) => a.name.localeCompare(b.name));
    return [separatorOption, ...sorted];
  }, [allIngredients]);

  const userCategories = useMemo(() => {
    return categories.filter(c => c.name !== 'All' && c.name !== 'Uncategorized').sort((a, b) => a.name.localeCompare(b.name));
  }, [categories]);
  

  if (!product || ingredientsLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen p-6 space-y-8 bg-gray-50">
      <header className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href={`/recipes/${product.id}`} passHref>
            <Button variant="ghost" size="icon">
              <ChevronLeft className="h-6 w-6" />
            </Button>
          </Link>
          <h1 className="font-serif text-2xl font-bold">Edit Recipe</h1>
        </div>
        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
            <Button variant="ghost" size="icon" className="text-red-500" onClick={() => setIsDeleteDialogOpen(true)}>
              <Trash2 className="h-5 w-5" />
            </Button>
          {isDeleteDialogOpen && (
          <AlertDialogContent className="bg-destructive text-destructive-foreground">
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the recipe.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <Button onClick={() => setIsDeleteDialogOpen(false)} className="bg-transparent text-white border-0 hover:bg-white/20">Cancel</Button>
              <Button onClick={handleDelete} className="bg-white text-black hover:bg-white/90">
                Delete
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
          )}
        </AlertDialog>
      </header>

      <div className="space-y-6">
        <div
          className="bg-gray-100 rounded-xl w-full aspect-video flex items-center justify-center cursor-pointer relative border-2 border-dashed border-gray-300"
          onClick={() => !imagePreview && fileInputRef.current?.click()}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageUpload}
            className="hidden"
            accept="image/*"
          />
          {imagePreview ? (
            <>
              <Image
                src={imagePreview}
                alt="Recipe preview"
                fill
                className="object-cover rounded-xl"
              />
              <Button 
                variant="destructive" 
                size="icon" 
                className="absolute top-2 right-2 h-8 w-8 rounded-full z-10 border-2 border-white"
                onClick={handleRemoveImage}
              >
                <X className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <div className="text-center text-gray-400">
              <Camera className="h-10 w-10 mx-auto" />
              <p>Add Photo</p>
            </div>
          )}
        </div>

        <div className="space-y-2">
          <Input
            placeholder="Recipe Name"
            value={name}
            onChange={(e) => setName(capitalizeWords(e.target.value))}
            className={cn("bg-white", errors.name && "border-red-500")}
          />
          <Textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="bg-white no-scrollbar"
          />
        </div>

        <div className="flex items-center space-x-2">
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="bg-white">
              <SelectValue placeholder="Select Category" />
            </SelectTrigger>
            <SelectContent>
              {userCategories.map((cat) => (
                <SelectItem key={cat.id} value={cat.name}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Dialog open={isAddCategoryOpen} onOpenChange={setIsAddCategoryOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" size="icon" className="bg-white aspect-square h-10 w-10 flex-shrink-0">
                    <Plus className="h-4 w-4" />
                </Button>
            </DialogTrigger>
            <DialogContent hideCloseButton>
                <DialogHeader>
                    <DialogTitle>Add New Category</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="add-name" className="text-right">
                        Name
                    </Label>
                    <Input
                        id="add-name"
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(capitalizeWords(e.target.value))}
                        className="col-span-3"
                        placeholder="Category name"
                    />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="add-icon" className="text-right">
                        Icon
                    </Label>
                    <Select value={newCategoryIcon} onValueChange={setNewCategoryIcon}>
                        <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select an icon" />
                        </SelectTrigger>
                        <SelectContent>
                        <div className="grid grid-cols-4 gap-2 p-2">
                            {iconList.map((iconName) => {
                            const IconComponent = iconMap[iconName];
                            return (
                                <SelectItem key={iconName} value={iconName} className="p-2 justify-center data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground">
                                <IconComponent className="h-5 w-5" />
                                </SelectItem>
                            );
                            })}
                        </div>
                        </SelectContent>
                    </Select>
                    </div>
                </div>
                <DialogFooter>
                    <Button type="button" variant="outline" onClick={() => setIsAddCategoryOpen(false)}>Cancel</Button>
                    <Button type="submit" onClick={handleAddCategory}>Save</Button>
                </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="flex flex-col space-y-2">
            <div className="grid grid-cols-3 gap-2">
                <div className="border rounded-md p-2 bg-white text-center flex flex-col justify-center">
                    <p className="text-xs text-muted-foreground">Cooking Time (min)</p>
                    <Input
                        type="number"
                        placeholder="..."
                        value={cookingTime ?? ''}
                        onChange={(e) => setCookingTime(e.target.value === '' ? undefined : parseInt(e.target.value))}
                        className="font-bold text-sm h-auto p-0 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 no-spinner w-full text-center"
                    />
                </div>
                <div className="border rounded-md p-2 bg-white text-center flex flex-col justify-center">
                  <p className="text-xs text-muted-foreground">Oven Temp (°C)</p>
                   <Input
                      type="number"
                      placeholder="..."
                      value={ovenTemperature ?? ''}
                      onChange={(e) => setOvenTemperature(e.target.value === '' ? undefined : parseInt(e.target.value))}
                      className="font-bold text-sm h-auto p-0 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 no-spinner w-full text-center"
                  />
              </div>
               <div className="border rounded-md p-2 bg-white text-center flex flex-col justify-center">
                  <p className="text-xs text-muted-foreground">Yield (g)</p>
                   <Input
                      type="number"
                      placeholder="..."
                      value={yieldPerPortion ?? ''}
                      onChange={(e) => setYieldPerPortion(e.target.value === '' ? undefined : parseInt(e.target.value))}
                      className="font-bold text-sm h-auto p-0 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 no-spinner w-full text-center"
                  />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
                <div className="border rounded-md p-2 bg-white text-center flex flex-col justify-center">
                    <p className="text-xs text-muted-foreground">Nett Weight (g)</p>
                    <Input
                        type="text"
                        value={`${nettWeight.toLocaleString('de-DE')}`}
                        disabled
                        className="font-bold text-sm h-auto p-0 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 no-spinner w-full text-center disabled:cursor-text disabled:opacity-100"
                    />
                </div>
                <div className="border rounded-md p-2 bg-white text-center flex flex-col justify-center">
                    <p className="text-xs text-muted-foreground">Servings</p>
                    <Input
                        type="text"
                        value={totalServings}
                        disabled
                        className="font-bold text-sm h-auto p-0 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 no-spinner w-full text-center disabled:cursor-text disabled:opacity-100"
                    />
                </div>
            </div>
        </div>

        <div className="space-y-2">
          <Label>Ingredients</Label>
          <DndContext 
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleIngredientsDragEnd}
          >
            <SortableContext 
              items={recipeIngredients}
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-2">
                {recipeIngredients.map((ingredient, index) => (
                  <SortableIngredientItem 
                    key={ingredient.id}
                    ingredient={ingredient}
                    index={index}
                    onIngredientChange={handleIngredientChange}
                    onRemoveIngredient={handleRemoveIngredient}
                    allIngredients={sortedIngredients}
                  >
                    <Select
                      value={ingredient.name}
                      onValueChange={(value) => handleIngredientChange(index, 'name', value)}
                    >
                      <SelectTrigger className="bg-white">
                        <SelectValue placeholder="Select Ingredient" />
                      </SelectTrigger>
                      <SelectContent>
                        {sortedIngredients.map((ing) => (
                          ing.name === SEPARATOR_VALUE ? (
                              <SelectItem key={ing.id} value={SEPARATOR_VALUE} >{SEPARATOR_VALUE}</SelectItem>
                          ) : (
                              <SelectItem key={ing.id} value={ing.name}>
                              {ing.name}
                              </SelectItem>
                          )
                        ))}
                      </SelectContent>
                    </Select>
                    
                    {ingredient.name === SEPARATOR_VALUE ? (
                      <div className='w-full flex items-center'>
                        <Separator className='flex-grow' />
                      </div>
                    ) : (
                      <div className="relative w-24 flex-shrink-0">
                        <Input
                          type="text"
                          placeholder="Qty"
                          value={ingredient.quantity}
                          onChange={(e) => handleIngredientChange(index, 'quantity', e.target.value.replace(/[^0-9.]/g, ''))}
                          className="bg-white pr-10 no-spinner text-right"
                        />
                        {ingredient.unit && (
                          <span className="absolute right-2 top-1/2 -translate-y-1/2 text-sm text-muted-foreground pointer-events-none">
                            {ingredient.unit}
                          </span>
                        )}
                      </div>
                    )}
                    
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveIngredient(index)}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>                  </SortableIngredientItem>
                ))}
              </div>
            </SortableContext>
          </DndContext>
          <Button variant="outline" onClick={handleAddIngredient} className="w-full">
            <Plus className="h-4 w-4 mr-2" />
            Add Ingredient
          </Button>
        </div>


        <div className="space-y-2">
          <Label>Step-by-step Instructions</Label>
          <DndContext 
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleInstructionsDragEnd}
          >
            <SortableContext 
              items={instructions.map((_, index) => `instruction-${index}`)}
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-2">
                {instructions.map((step, index) => (
                  <SortableInstructionItem 
                    key={`instruction-${index}`}
                    step={step}
                    index={index}
                    onInstructionChange={handleInstructionChange}
                    onRemoveInstruction={handleRemoveInstruction}
                  >
                    <span className="font-semibold text-gray-500 pt-2">{index + 1}.</span>
                    <Textarea
                      placeholder={`Step ${index + 1}`}
                      value={step}
                      onChange={(e) => handleInstructionChange(index, e.target.value)}
                      className="bg-white flex-grow no-scrollbar"
                      rows={1}
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveInstruction(index)}
                      className="mt-1"
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </SortableInstructionItem>
                ))}
              </div>
            </SortableContext>
          </DndContext>
          <Button variant="outline" onClick={handleAddInstruction} className="w-full">
            <Plus className="h-4 w-4 mr-2" />
            Add Step
          </Button>
        </div>
      </div>

      <div className="mt-auto pt-6 flex items-center gap-4">
        <Link href={`/recipes/${product.id}`} passHref className="flex-1">
          <Button variant="outline" className="w-full" disabled={isSaving}>
            Cancel
          </Button>
        </Link>
        <Button className="flex-1" onClick={handleSave} disabled={isSaving}>
          {isSaving ? 'Saving...' : 'Save'}
        </Button>
      </div>
    </div>
  );
}
```
---
### `src/app/recipes/[id]/page.tsx`
---
```tsx
'use client';

import React, { useEffect, useState, useMemo, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, Clock, Camera, Bookmark, Cookie, Package, Wallet, MoreVertical, Pencil, Trash2, ArrowLeft, ArrowRight, Thermometer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useProducts } from '@/hooks/use-products';
import { type Product, type RecipeIngredientItem } from '@/lib/types';
import { Loader } from '@/components/ui/loader';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { useIngredients } from '@/hooks/use-ingredients';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from '@/hooks/use-toast';
import { ActionMenu } from '@/components/layout/ActionMenu';


const SEPARATOR_VALUE = '--- Separator ---';

export default function RecipeDetailPage() {
  const router = useRouter();
  const params = useParams();
  const { id: recipeId } = params;

  const { products, loading, toggleFavorite, deleteProduct } = useProducts();
  const { ingredients: allIngredients, loading: ingredientsLoading } = useIngredients();
  const [product, setProduct] = useState<Product | null>(null);
  const [multiplier, setMultiplier] = useState(1);
  const [carouselApi, setCarouselApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)
  const { toast } = useToast();


  useEffect(() => {
    if (!carouselApi) {
      return
    }
 
    setCount(carouselApi.scrollSnapList().length)
    setCurrent(carouselApi.selectedScrollSnap() + 1)
 
    carouselApi.on("select", () => {
      setCurrent(carouselApi.selectedScrollSnap() + 1)
    })
  }, [carouselApi])

  useEffect(() => {
    if (typeof recipeId === 'string' && products.length > 0) {
      const foundProduct = products.find(p => p.id === recipeId);
      if (foundProduct) {
        setProduct(foundProduct);
      } else {
        router.push('/recipes');
      }
    }
  }, [recipeId, products, router]);
  
  const handleDelete = () => {
    if (!product) return;
    deleteProduct(product.id);
    toast({
      title: 'Recipe Deleted',
      description: `${product.name} has been successfully deleted.`,
    });
    router.push('/recipes');
  };

  const {
    name,
    imageUrl,
    description,
    cookingTime,
    ingredients,
    instructions,
    featured,
    yieldPerPortion,
    ovenTemperature,
  } = product || {};

  const multipliedIngredients = (quantity: string) => {
    const numericQuantity = parseFloat(quantity);
    if (isNaN(numericQuantity)) return quantity;
    return (numericQuantity * multiplier).toString();
  };

  const nettWeight = useMemo(() => {
    if (!ingredients) return 0;

    const convertToGrams = (quantity: string, unit: string): number => {
        const numericQuantity = parseFloat(multipliedIngredients(quantity));
        if (isNaN(numericQuantity)) return 0;

        switch (unit.toLowerCase()) {
            case 'kg': return numericQuantity * 1000;
            case 'l': return numericQuantity * 1000; // Simplified conversion
            case 'g': return numericQuantity;
            case 'ml': return numericQuantity; // Simplified conversion
            case 'oz': return numericQuantity * 28.35;
            default: return 0; // pcs, etc.
        }
    };

    return ingredients.reduce((total, ingredient) => {
        if (ingredient.name === SEPARATOR_VALUE) return total;
        return total + convertToGrams(ingredient.quantity, ingredient.unit);
    }, 0);
  }, [ingredients, multiplier]);

  const totalCost = useMemo(() => {
    if (!ingredients || !allIngredients.length) return { amount: 0, currency: '' };

    let total = 0;
    let currency = '';

    const getBaseUnit = (unit: string) => {
        if (!unit) return '';
        switch (unit.toLowerCase()) {
            case 'kg':
            case 'g':
                return 'g';
            case 'l':
            case 'ml':
                return 'ml';
            case 'oz':
                return 'oz';
            case 'pcs':
                return 'pcs';
            default:
                return unit;
        }
    }

    const convertToSmallestUnit = (quantity: number, unit: string) => {
        if (!unit) return quantity;
        switch(unit.toLowerCase()) {
            case 'kg': return quantity * 1000;
            case 'l': return quantity * 1000;
            default: return quantity;
        }
    }

    for (const recipeIngredient of ingredients) {
        if (recipeIngredient.name === SEPARATOR_VALUE) continue;
        
        const fullIngredient = allIngredients.find(i => i.name === recipeIngredient.name);
        if (fullIngredient && fullIngredient.price && fullIngredient.weight && fullIngredient.unit && fullIngredient.currency) {
            
            const recipeQty = parseFloat(multipliedIngredients(recipeIngredient.quantity));
            if (isNaN(recipeQty)) continue;

            const priceBaseQty = convertToSmallestUnit(fullIngredient.weight, fullIngredient.unit);
            const recipeBaseQty = convertToSmallestUnit(recipeQty, recipeIngredient.unit);
            
            const recipeBaseUnit = getBaseUnit(recipeIngredient.unit);
            const priceBaseUnit = getBaseUnit(fullIngredient.unit);

            if (priceBaseQty > 0 && recipeBaseUnit === priceBaseUnit) {
                const cost = (fullIngredient.price / priceBaseQty) * recipeBaseQty;
                total += cost;
                if (!currency) {
                    currency = fullIngredient.currency;
                }
            }
        }
    }

    return { amount: total, currency };
  }, [ingredients, allIngredients, multiplier]);

  const totalServings = useMemo(() => {
    if (!nettWeight || !yieldPerPortion || yieldPerPortion <= 0) {
      return 0;
    }
    return Math.ceil(nettWeight / yieldPerPortion);
  }, [nettWeight, yieldPerPortion]);
  
  const costPerServing = useMemo(() => {
    if (totalServings === 0 || totalCost.amount === 0) return 0;
    return totalCost.amount / totalServings;
  }, [totalCost, totalServings]);

  const ingredientGroups = useMemo(() => {
    if (!ingredients) return [];
    
    const groups: RecipeIngredientItem[][] = [];
    let currentGroup: RecipeIngredientItem[] = [];

    for (const ingredient of ingredients) {
      if (ingredient.name === SEPARATOR_VALUE) {
        if (currentGroup.length > 0) {
          groups.push(currentGroup);
        }
        currentGroup = [];
      } else {
        currentGroup.push(ingredient);
      }
    }

    if (currentGroup.length > 0) {
      groups.push(currentGroup);
    }

    return groups;
  }, [ingredients]);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if(product) {
      toggleFavorite(product.id);
    }
  };

  const cleanInstructions = useMemo(() => {
    return instructions?.filter(step => step.trim()) || [];
  }, [instructions]);

  if (loading || !product || ingredientsLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Loader />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed top-0 left-0 right-0 w-full h-[50vh] z-0">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={name!}
            fill
            className="object-cover"
            priority
          />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <Camera className="h-12 w-12 text-gray-400" />
          </div>
        )}
      </div>
      
      <header className="fixed top-0 left-0 right-0 p-4 flex justify-between items-center z-20">
        <Link href="/recipes" passHref>
          <Button variant="ghost" size="icon" className="bg-white/80 rounded-full">
            <ChevronLeft className="h-6 w-6" />
          </Button>
        </Link>
          <div className="flex items-center space-x-2">
            <div className="relative h-10 w-10 cursor-pointer flex items-center justify-center bg-white/80 rounded-full" onClick={handleFavoriteClick}>
              <Bookmark
                className={cn(
                  'h-6 w-6 transition-colors',
                  featured
                    ? 'fill-destructive stroke-destructive'
                    : 'fill-none stroke-black'
                )}
                strokeWidth={1.5}
              />
            </div>
          </div>
      </header>

      <div className="relative z-10 mt-[47vh] p-6 pb-24 bg-background rounded-t-3xl overflow-y-auto">
        <div className="space-y-1">
          <div className="flex justify-between items-center">
            <h2 className="text-3xl font-bold font-serif flex-1 pr-4 pb-2">{name}</h2>
            <ActionMenu product={product} onDelete={handleDelete} />
          </div>
          
          <div className="flex items-center gap-2 text-gray-800 font-semibold pb-4">
              <Wallet className="h-5 w-5 text-gray-400" />
              <span>
                  {totalCost.currency} {totalCost.amount.toLocaleString('de-DE', { maximumFractionDigits: 0 })}
              </span>
              {costPerServing > 0 && (
                  <span className="text-gray-500 font-normal">
                      ({totalCost.currency} {costPerServing.toLocaleString('de-DE', { maximumFractionDigits: 0 })} / serving)
                  </span>
              )}
          </div>
          
          {description && <p className="text-gray-500 py-2">{description}</p>}
        </div>

        <div className="grid grid-cols-4 gap-4 my-8">
            <InfoCard icon={Clock} title="Cooking" value={`${cookingTime || 'N/A'}`} unit="mins" />
            {ovenTemperature && <InfoCard icon={Thermometer} title="Oven" value={`${ovenTemperature}`} unit="°C" />}
            <InfoCard icon={Cookie} title="Yield" value={`${yieldPerPortion || 'N/A'}`} unit="g" />
            <InfoCard icon={Package} title="Servings" value={`${totalServings}`} unit="pcs" />
        </div>

        {ingredientGroups && ingredientGroups.length > 0 && (
          <div className="space-y-4 mt-8">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold">Ingredients ({ingredients?.filter(ing => ing.name !== SEPARATOR_VALUE).length})</h3>
              <div className="flex items-center border border-gray-200 rounded-md p-0.5 bg-gray-100">
                {[1, 2, 3, 4].map((m) => (
                  <Button
                    key={m}
                    size="sm"
                    className={cn(
                      "h-7 w-10 text-xs",
                      multiplier === m
                        ? "bg-white text-black shadow-sm"
                        : "bg-transparent text-gray-500"
                    )}
                    onClick={() => setMultiplier(m)}
                  >
                    {m}x
                  </Button>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              {ingredientGroups.map((group, groupIndex) => (
                <div key={`group-${groupIndex}`} className="bg-white p-4 rounded-xl shadow-sm space-y-3">
                  {group.map((ing, ingIndex) => (
                    <React.Fragment key={ing.id}>
                      <div className="flex items-center justify-between">
                        <p className="font-semibold">{ing.name}</p>
                        <p className="text-sm text-gray-400">{multipliedIngredients(ing.quantity)} {ing.unit}</p>
                      </div>
                      {ingIndex < group.length - 1 && <Separator />}
                    </React.Fragment>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {cleanInstructions.length > 0 && (
          <div className="space-y-4 mt-8">
            <h3 className="text-xl font-bold font-serif">Instructions</h3>
            <Carousel setApi={setCarouselApi} className="w-full">
              <CarouselContent>
                {cleanInstructions.map((step, index) => (
                  <CarouselItem key={index}>
                    <div className="p-1">
                      <div className="bg-white p-6 rounded-xl shadow-sm flex flex-col items-center text-center space-y-4 aspect-[4/3] justify-center">
                        <span className="flex items-center justify-center h-8 w-8 rounded-full bg-primary/10 text-primary font-bold text-sm flex-shrink-0">
                          {index + 1}
                        </span>
                        <p className="text-gray-700">{step}</p>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              {count > 1 && (
                <div className="flex items-center justify-center space-x-4 mt-4">
                  <CarouselPrevious className="static translate-y-0"/>
                  <div className="py-2 text-center text-sm text-muted-foreground">
                    Step {current} of {count}
                  </div>
                  <CarouselNext className="static translate-y-0"/>
                </div>
              )}
            </Carousel>
          </div>
        )}
      </div>
    </div>
  );
}


function InfoCard({ icon: Icon, title, value, unit }: { icon: React.ElementType, title: string, value: string, unit?: string }) {
    return (
        <div className="bg-white p-3 rounded-xl shadow-sm flex flex-col justify-between text-left h-full">
            <Icon className="h-5 w-5 text-gray-600 mb-4" />
            <div>
              <p className="text-xs text-gray-500">{title}</p>
              <p className="font-bold text-sm">{value}
                {unit && <span className="font-normal text-gray-500 ml-1">{unit}</span>}
              </p>
            </div>
        </div>
    );
}
```
---
### `src/app/recipes/new/page.tsx`
---
```tsx
'use client';

import React, { useState, useRef, ChangeEvent, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Camera, Plus, X, Trash2, GripVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectSeparator,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useCategories } from '@/hooks/use-categories';
import { useProducts } from '@/hooks/use-products';
import { useToast } from '@/hooks/use-toast';
import { type Product, type RecipeIngredientItem } from '@/lib/types';
import Image from 'next/image';
import { Label } from '@/components/ui/label';
import { iconMap, iconList } from '@/lib/icons';
import { cn } from '@/lib/utils';
import { useIngredients } from '@/hooks/use-ingredients';
import { Separator } from '@/components/ui/separator';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { Loader } from '@/components/ui/loader';
import { serverTimestamp } from 'firebase/firestore';

const capitalizeWords = (str: string) => {
  if (!str) return '';
  return str.replace(/\b\w/g, char => char.toUpperCase());
};

const SEPARATOR_VALUE = '--- Separator ---';

// Helper function to generate a unique client-side ID
const generateClientSideId = () => `${Date.now()}-${Math.random()}`;

function SortableIngredientItem({ ingredient, index, onIngredientChange, onRemoveIngredient, allIngredients, children }: { ingredient: RecipeIngredientItem, index: number, onIngredientChange: (index: number, field: keyof RecipeIngredientItem, value: string) => void, onRemoveIngredient: (index: number) => void, allIngredients: any[], children: React.ReactNode}) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
    } = useSortable({id: ingredient.id});
    
    const style = {
        transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
        transition,
    };

    return (
        <div ref={setNodeRef} style={style} className="flex items-center space-x-2">
            <Button variant="ghost" size="icon" {...attributes} {...listeners} className="cursor-grab touch-none bg-gray-100 rounded-md">
                <GripVertical className="h-5 w-5 text-gray-400" />
            </Button>
            {children}
        </div>
    );
}


function SortableInstructionItem({ step, index, onInstructionChange, onRemoveInstruction, children }: { step: string, index: number, onInstructionChange: (index: number, value: string) => void, onRemoveInstruction: (index: number) => void, children: React.ReactNode}) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
    } = useSortable({id: `instruction-${index}`});
    
    const style = {
        transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
        transition,
    };

    return (
        <div ref={setNodeRef} style={style} className="flex items-start space-x-2">
            <Button variant="ghost" size="icon" {...attributes} {...listeners} className="cursor-grab mt-1 touch-none bg-gray-100 rounded-md">
                <GripVertical className="h-5 w-5 text-gray-400" />
            </Button>
            {children}
        </div>
    );
}

export default function NewRecipePage() {
  const router = useRouter();
  const { categories, addCategory: addNewCategoryHook } = useCategories();
  const { ingredients: allIngredients } = useIngredients();
  const { addProduct } = useProducts();
  const { toast } = useToast();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [recipeIngredients, setRecipeIngredients] = useState<RecipeIngredientItem[]>([]);
  const [instructions, setInstructions] = useState<string[]>([]);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [yieldPerPortion, setYieldPerPortion] = useState<number | undefined>();
  const [cookingTime, setCookingTime] = useState<number | undefined>();
  const [ovenTemperature, setOvenTemperature] = useState<number | undefined>();


  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isAddCategoryOpen, setIsAddCategoryOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryIcon, setNewCategoryIcon] = useState(iconList[0]);
  const [errors, setErrors] = useState<{ name?: boolean }>({});
  
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        delay: 100,
        tolerance: 5,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 100,
        tolerance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const nettWeight = useMemo(() => {
    const convertToGrams = (quantity: string, unit: string): number => {
        const numericQuantity = parseFloat(quantity);
        if (isNaN(numericQuantity)) return 0;

        switch (unit.toLowerCase()) {
            case 'kg': return numericQuantity * 1000;
            case 'l': return numericQuantity * 1000; // Simplified conversion
            case 'g': return numericQuantity;
            case 'ml': return numericQuantity; // Simplified conversion
            case 'oz': return numericQuantity * 28.35;
            default: return 0; // pcs, etc.
        }
    };

    return recipeIngredients.reduce((total, ingredient) => {
        if (ingredient.name === SEPARATOR_VALUE) return total;
        return total + convertToGrams(ingredient.quantity, ingredient.unit);
    }, 0);
  }, [recipeIngredients]);
  
  const totalServings = useMemo(() => {
    if (!nettWeight || !yieldPerPortion || yieldPerPortion <= 0) {
      return 0;
    }
    return Math.ceil(nettWeight / yieldPerPortion);
  }, [nettWeight, yieldPerPortion]);

  function handleIngredientsDragEnd(event: DragEndEvent) {
    const {active, over} = event;
    
    if (active.id !== over?.id) {
      setRecipeIngredients((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over!.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  }

  function handleInstructionsDragEnd(event: DragEndEvent) {
    const {active, over} = event;
    
    if (active.id !== over?.id) {
      setInstructions((items) => {
        const oldIndex = items.findIndex((_, index) => `instruction-${index}` === active.id);
        const newIndex = items.findIndex((_, index) => `instruction-${index}` === over!.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  }

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 1024 * 1024) { // 1MB limit
        toast({
          variant: "destructive",
          title: "File Too Large",
          description: "Image size cannot exceed 1MB. Please choose a smaller file.",
        });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setImagePreview(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async () => {
    setErrors({});
    if (!name) {
      setErrors({ name: true });
      toast({
        variant: 'destructive',
        title: 'Form Incomplete',
        description: 'Please fill out recipe name.',
      });
      return;
    }
    
    setIsSaving(true);
    try {
      const newRecipeData: Omit<Product, 'id'> = {
        name: capitalizeWords(name),
        description,
        category: category || 'Uncategorized',
        ingredients: recipeIngredients,
        instructions: instructions.filter(step => step.trim() !== ''),
        featured: false,
        source: 'User',
        imageHint: capitalizeWords(name),
        imageUrl: imagePreview || '',
        yieldPerPortion: yieldPerPortion ?? null,
        cookingTime: cookingTime ?? null,
        ovenTemperature: ovenTemperature ?? null,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      await addProduct(newRecipeData);
      
      toast({
        title: 'Recipe Added',
        description: `${name} has been successfully added.`,
      });

      router.push('/recipes');
    } catch (error) {
      console.error("Error saving recipe:", error);
      toast({
          variant: 'destructive',
          title: 'Save Failed',
          description: 'Could not save the recipe. Please try again.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  const handleAddCategory = () => {
    const finalNewName = capitalizeWords(newCategoryName.trim());
    if (finalNewName && !categories.find(c => c.name.toLowerCase() === finalNewName.toLowerCase())) {
        addNewCategoryHook(finalNewName, newCategoryIcon);
        toast({
            title: "Category Added",
            description: `The category "${finalNewName}" has been created.`,
        });
        setNewCategoryName('');
        setNewCategoryIcon(iconList[0]);
        setCategory(finalNewName); // auto-select the new category
        setIsAddCategoryOpen(false);
    }
  };

  const handleAddIngredient = () => {
    setRecipeIngredients([...recipeIngredients, { id: generateClientSideId(), name: '', quantity: '', unit: '' }]);
  };

  const handleIngredientChange = (index: number, field: keyof RecipeIngredientItem, value: string) => {
    const newIngredients = [...recipeIngredients];
    (newIngredients[index] as any)[field] = value;

    if (field === 'name') {
      if (value === SEPARATOR_VALUE) {
        newIngredients[index].unit = '';
        newIngredients[index].quantity = '';
      } else {
        const selectedIngredient = allIngredients.find(ing => ing.name === value);
        if (selectedIngredient) {
          newIngredients[index].unit = selectedIngredient.unit || '';
        }
      }
    }

    setRecipeIngredients(newIngredients);
  };
  
  const handleRemoveIngredient = (index: number) => {
    const newIngredients = recipeIngredients.filter((_, i) => i !== index);
    setRecipeIngredients(newIngredients);
  };

  const handleInstructionChange = (index: number, value: string) => {
    const newInstructions = [...instructions];
    newInstructions[index] = value;
    setInstructions(newInstructions);
  };

  const handleAddInstruction = () => {
    setInstructions([...instructions, '']);
  };

  const handleRemoveInstruction = (index: number) => {
    const newInstructions = instructions.filter((_, i) => i !== index);
    setInstructions(newInstructions);
  };

  const sortedIngredients = useMemo(() => {
    const separatorOption = { id: SEPARATOR_VALUE, name: SEPARATOR_VALUE };
    const sorted = [...allIngredients].sort((a, b) => a.name.localeCompare(b.name));
    return [separatorOption, ...sorted];
  }, [allIngredients]);

  const userCategories = useMemo(() => {
    return categories.filter(c => c.name !== 'All' && c.name !== 'Uncategorized').sort((a, b) => a.name.localeCompare(b.name));
  }, [categories]);

  return (
    <div className="flex flex-col min-h-screen p-6 space-y-8 bg-gray-50">
      <header className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href="/recipes" passHref>
            <Button variant="ghost" size="icon">
              <ChevronLeft className="h-6 w-6" />
            </Button>          
          </Link>
          <h1 className="font-serif text-2xl font-bold">Add New Recipe</h1>
        </div>
      </header>

      <div className="space-y-6">
        <div
          className="bg-gray-100 rounded-xl w-full aspect-video flex items-center justify-center cursor-pointer relative border-2 border-dashed border-gray-300"
          onClick={() => !imagePreview && fileInputRef.current?.click()}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageUpload}
            className="hidden"
            accept="image/*"
          />
          {imagePreview ? (
            <>
              <Image
                src={imagePreview}
                alt="Recipe preview"
                fill
                className="object-cover rounded-xl"
              />
              <Button 
                variant="destructive" 
                size="icon" 
                className="absolute top-2 right-2 h-8 w-8 rounded-full z-10 border-2 border-white"
                onClick={handleRemoveImage}
              >
                <X className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <div className="text-center text-gray-400">
              <Camera className="h-10 w-10 mx-auto" />
              <p>Add Photo</p>
            </div>
          )}
        </div>

        <div className="space-y-2">
          <Input
            placeholder="Recipe Name"
            value={name}
            onChange={(e) => setName(capitalizeWords(e.target.value))}
            className={cn("bg-white", errors.name && "border-red-500")}
          />
          <Textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="bg-white no-scrollbar"
          />
        </div>

        <div className="flex items-center space-x-2">
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="bg-white">
              <SelectValue placeholder="Select Category" />
            </SelectTrigger>
            <SelectContent>
              {userCategories.map((cat) => (
                <SelectItem key={cat.id} value={cat.name}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Dialog open={isAddCategoryOpen} onOpenChange={setIsAddCategoryOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" size="icon" className="bg-white aspect-square h-10 w-10 flex-shrink-0">
                    <Plus className="h-4 w-4" />
                </Button>
            </DialogTrigger>
            <DialogContent hideCloseButton>
                <DialogHeader>
                    <DialogTitle>Add New Category</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="add-name" className="text-right">
                        Name
                    </Label>
                    <Input
                        id="add-name"
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(capitalizeWords(e.target.value))}
                        className="col-span-3"
                        placeholder="Category name"
                    />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="add-icon" className="text-right">
                        Icon
                    </Label>
                    <Select value={newCategoryIcon} onValueChange={setNewCategoryIcon}>
                        <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select an icon" />
                        </SelectTrigger>
                        <SelectContent>
                        <div className="grid grid-cols-4 gap-2 p-2">
                            {iconList.map((iconName) => {
                            const IconComponent = iconMap[iconName];
                            return (
                                <SelectItem key={iconName} value={iconName} className="p-2 justify-center data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground">
                                <IconComponent className="h-5 w-5" />
                                </SelectItem>
                            );
                            })}
                        </div>
                        </SelectContent>
                    </Select>
                    </div>
                </div>
                <DialogFooter>
                    <Button type="button" variant="outline" onClick={() => setIsAddCategoryOpen(false)}>Cancel</Button>
                    <Button type="submit" onClick={handleAddCategory}>Save</Button>
                </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
        
        <div className="flex flex-col space-y-2">
            <div className="grid grid-cols-3 gap-2">
                <div className="border rounded-md p-2 bg-white text-center flex flex-col justify-center">
                    <p className="text-xs text-muted-foreground">Cooking Time (min)</p>
                    <Input
                        type="number"
                        placeholder="..."
                        value={cookingTime === undefined ? '' : cookingTime}
                        onChange={(e) => setCookingTime(e.target.value === '' ? undefined : parseInt(e.target.value))}
                        className="font-bold text-sm h-auto p-0 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 no-spinner w-full text-center"
                    />
                </div>
                <div className="border rounded-md p-2 bg-white text-center flex flex-col justify-center">
                    <p className="text-xs text-muted-foreground">Oven Temp (°C)</p>
                     <Input
                        type="number"
                        placeholder="..."
                        value={ovenTemperature === undefined ? '' : ovenTemperature}
                        onChange={(e) => setOvenTemperature(e.target.value === '' ? undefined : parseInt(e.target.value))}
                        className="font-bold text-sm h-auto p-0 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 no-spinner w-full text-center"
                    />
                </div>
                 <div className="border rounded-md p-2 bg-white text-center flex flex-col justify-center">
                    <p className="text-xs text-muted-foreground">Yield (g)</p>
                     <Input
                        type="number"
                        placeholder="..."
                        value={yieldPerPortion === undefined ? '' : yieldPerPortion}
                        onChange={(e) => setYieldPerPortion(e.target.value === '' ? undefined : parseInt(e.target.value))}
                        className="font-bold text-sm h-auto p-0 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 no-spinner w-full text-center"
                    />
                </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
                <div className="border rounded-md p-2 bg-white text-center flex flex-col justify-center">
                    <p className="text-xs text-muted-foreground">Nett Weight (g)</p>
                    <Input
                        type="text"
                        value={`${nettWeight.toLocaleString('de-DE')}`}
                        disabled
                        className="font-bold text-sm h-auto p-0 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 no-spinner w-full text-center disabled:cursor-text disabled:opacity-100"
                    />
                </div>
               <div className="border rounded-md p-2 bg-white text-center flex flex-col justify-center">
                  <p className="text-xs text-muted-foreground">Servings</p>
                  <Input
                      type="text"
                      value={totalServings}
                      disabled
                      className="font-bold text-sm h-auto p-0 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 no-spinner w-full text-center disabled:cursor-text disabled:opacity-100"
                  />
              </div>
          </div>
        </div>

        <div className="space-y-2">
          <Label>Ingredients</Label>
          <DndContext 
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleIngredientsDragEnd}
          >
            <SortableContext 
              items={recipeIngredients}
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-2">
                {recipeIngredients.map((ingredient, index) => (
                  <SortableIngredientItem 
                    key={ingredient.id}
                    ingredient={ingredient}
                    index={index}
                    onIngredientChange={handleIngredientChange}
                    onRemoveIngredient={handleRemoveIngredient}
                    allIngredients={sortedIngredients}
                  >
                    <Select
                      value={ingredient.name}
                      onValueChange={(value) => handleIngredientChange(index, 'name', value)}
                    >
                      <SelectTrigger className="bg-white">
                        <SelectValue placeholder="Select Ingredient" />
                      </SelectTrigger>
                      <SelectContent>
                        {sortedIngredients.map((ing) => (
                          ing.name === SEPARATOR_VALUE ? (
                              <SelectItem key={ing.id} value={SEPARATOR_VALUE} >{SEPARATOR_VALUE}</SelectItem>
                          ) : (
                              <SelectItem key={ing.id} value={ing.name}>
                              {ing.name}
                              </SelectItem>
                          )
                        ))}
                      </SelectContent>
                    </Select>
    
                    {ingredient.name === SEPARATOR_VALUE ? (
                      <div className='w-full flex items-center'>
                        <Separator className='flex-grow' />
                      </div>
                    ) : (
                      <div className="relative w-24 flex-shrink-0">
                        <Input
                          type="text"
                          placeholder="Qty"
                          value={ingredient.quantity}
                          onChange={(e) => handleIngredientChange(index, 'quantity', e.target.value.replace(/[^0-9.]/g, ''))}
                          className="bg-white pr-10 no-spinner text-right"
                        />
                        {ingredient.unit && (
                          <span className="absolute right-2 top-1/2 -translate-y-1/2 text-sm text-muted-foreground pointer-events-none">
                            {ingredient.unit}
                          </span>
                        )}
                      </div>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveIngredient(index)}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </SortableIngredientItem>
                ))}
              </div>
            </SortableContext>
          </DndContext>
          <Button variant="outline" onClick={handleAddIngredient} className="w-full">
            <Plus className="h-4 w-4 mr-2" />
            Add Ingredient
          </Button>
        </div>

        <div className="space-y-2">
          <Label>Step-by-step Instructions</Label>
           <DndContext 
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleInstructionsDragEnd}
          >
            <SortableContext 
              items={instructions.map((_, index) => `instruction-${index}`)}
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-2">
                {instructions.map((step, index) => (
                   <SortableInstructionItem 
                    key={`instruction-${index}`}
                    step={step}
                    index={index}
                    onInstructionChange={handleInstructionChange}
                    onRemoveInstruction={handleRemoveInstruction}
                  >
                    <span className="font-semibold text-gray-500 pt-2">{index + 1}.</span>
                    <Textarea
                      placeholder={`Step ${index + 1}`}
                      value={step}
                      onChange={(e) => handleInstructionChange(index, e.target.value)}
                      className="bg-white flex-grow no-scrollbar"
                      rows={1}
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveInstruction(index)}
                      className="mt-1"
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </SortableInstructionItem>
                ))}
              </div>
            </SortableContext>
          </DndContext>
          <Button variant="outline" onClick={handleAddInstruction} className="w-full">
            <Plus className="h-4 w-4 mr-2" />
            Add Step
          </Button>
        </div>
      </div>

      <div className="mt-auto pt-6 flex items-center gap-4">
        <Link href="/recipes" passHref className="flex-1">
          <Button variant="outline" className="w-full" disabled={isSaving}>
            Cancel
          </Button>
        </Link>
        <Button className="flex-1" onClick={handleSave} disabled={isSaving}>
          {isSaving ? 'Saving...' : 'Save'}
        </Button>
      </div>
    </div>
  );
}
```
---
### `src/app/recipes/page.tsx`
---
```tsx
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Bookmark,
  ArrowUpDown,
  Search,
  Pencil,
  LayoutGrid,
  LayoutDashboard,
  List,
  Camera,
  MoreVertical,
  Trash2,
  X,
  Plus,
  Copy,
  Calendar,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useProducts } from '@/hooks/use-products';
import { type Product, type DisplayCategory } from '@/lib/types';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Loader } from '@/components/ui/loader';
import { useMemo, useState, useEffect, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Header } from '@/components/layout/Header';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { useCategories } from '@/hooks/use-categories';
import { iconMap } from '@/lib/icons';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { ActionMenu } from '@/components/layout/ActionMenu';
import Masonry from 'react-masonry-css';
import { format } from 'date-fns';
import { Timestamp } from 'firebase/firestore';

function ProductCard({
  product,
  onDelete,
  onDuplicate,
}: {
  product: Product;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
}) {
  const router = useRouter();
  
  const handleCardClick = () => {
    router.push(`/recipes/${product.id}`);
  };

  return (
    <div onClick={handleCardClick} className="cursor-pointer h-full">
      <Card className="bg-white rounded-2xl p-3 shadow-sm relative overflow-visible flex flex-col h-full">
        <div className="bg-gray-100 rounded-xl mb-3 aspect-square relative flex items-center justify-center">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover rounded-xl"
              data-ai-hint={product.imageHint}
            />
          ) : (
            <Camera className="h-10 w-10 text-gray-300" />
          )}
        </div>
        <div className="flex-grow flex flex-col justify-between min-h-[5rem]">
          <div>
            <h3 className="font-bold text-sm line-clamp-2">{product.name}</h3>
            <p className="text-xs text-gray-500 truncate">{product.category}</p>
          </div>
        </div>
        <div className="absolute bottom-1 right-1 z-10">
          <ActionMenu product={product} onDelete={onDelete} onDuplicate={onDuplicate} />
        </div>
      </Card>
    </div>
  );
}

function ProductListCard({
  product,
  onDelete,
  onDuplicate,
}: {
  product: Product;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
}) {
  const router = useRouter();

  const handleCardClick = () => {
    router.push(`/recipes/${product.id}`);
  };

  return (
    <div onClick={handleCardClick} className="cursor-pointer relative">
      <Card className="bg-white p-3 rounded-2xl shadow-sm flex items-center w-full">
        <div className="bg-gray-100 rounded-xl mr-4 w-24 h-24 relative aspect-square flex items-center justify-center">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover rounded-xl"
              data-ai-hint={product.imageHint}
            />
          ) : (
            <Camera className="h-10 w-10 text-gray-300" />
          )}
        </div>
        <div className="min-w-0 flex-1 flex flex-col justify-center pr-8">
          <h3 className="font-bold text-sm">{product.name}</h3>
          <p className="text-xs text-gray-500">{product.category}</p>
        </div>
      </Card>
      <div className="absolute top-1/2 right-3 -translate-y-1/2 z-10">
          <ActionMenu product={product} onDelete={onDelete} onDuplicate={onDuplicate} direction='vertical'/>
        </div>
    </div>
  );
}

function MasonryProductCard({ product, className, onDelete, onDuplicate }: { product: Product, className?: string, onDelete: (id: string) => void, onDuplicate: (id: string) => void }) {
    const router = useRouter();
    
    const handleCardClick = () => {
        router.push(`/recipes/${product.id}`);
    };

    return (
        <Card onClick={handleCardClick} className={cn("cursor-pointer break-inside-avoid rounded-xl shadow-sm flex flex-col relative group", className)}>
            <div className="bg-gray-100 aspect-square relative flex items-center justify-center rounded-t-xl overflow-hidden flex-grow">
                {product.imageUrl ? (
                    <Image
                        src={product.imageUrl}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={product.imageHint}
                    />
                ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                        <Camera className="h-10 w-10 text-gray-400" />
                    </div>
                )}
            </div>
            <div className="absolute top-1 right-1 z-10 transition-opacity">
              <ActionMenu product={product} onDelete={onDelete} onDuplicate={onDuplicate} direction="vertical-down" />
            </div>
            <CardContent className="p-4 bg-white rounded-b-xl flex flex-col justify-center min-h-[4.5rem]">
                <h3 className="text-sm font-bold line-clamp-2 mb-1">{product.name}</h3>
                <p className="text-xs text-gray-400">{product.category}</p>
            </CardContent>
        </Card>
    );
}

type SortDirection = 'asc' | 'desc';
type ViewMode = 'card' | 'list' | 'masonry';

const ITEMS_PER_PAGE = 12;

export default function RecipesPage() {
  const { products, loading: productsLoading, toggleFavorite, deleteProduct, duplicateProduct } = useProducts();
  const { allCategories, loading: categoriesLoading } = useCategories();
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState<ViewMode>('card');
  const [currentPage, setCurrentPage] = useState(1);
  const { toast } = useToast();

  const displayCategories: DisplayCategory[] = useMemo(() => {
    return allCategories
      .map((c) => ({
        ...c,
        icon: iconMap[c.icon] || iconMap.Archive,
      }))
      .filter((c) => c.name !== 'Uncategorized');
  }, [allCategories]);

  const handleSort = () => {
    setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
  };

  const handleDelete = (id: string) => {
    const product = products.find(p => p.id === id);
    if (product) {
        deleteProduct(id);
        toast({
            title: 'Recipe Deleted',
            description: `${product.name} has been successfully deleted.`,
        });
    }
  };

  const handleDuplicate = (id: string) => {
    const product = products.find(p => p.id === id);
    if (product) {
      duplicateProduct(id);
      toast({
        title: 'Recipe Duplicated',
        description: `A copy of "${product.name}" has been created.`,
      });
    }
  };

  const filteredProducts = useMemo(() => {
    if (!products) return [];
    
    let results = products;

    if (selectedCategory !== 'All') {
      results = results.filter(
        (p) => p.category?.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (searchQuery) {
      results = results.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return [...results].sort((a, b) => {
      const dir = sortDirection === 'asc' ? 1 : -1;
      return a.name.localeCompare(b.name) * dir;
    });
  }, [products, sortDirection, searchQuery, selectedCategory]);
  
  const pageCount = useMemo(() => {
    if (viewMode === 'masonry') return 1; // Masonry view shows all items
    return Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  }, [filteredProducts, viewMode]);

  const paginatedProducts = useMemo(() => {
    if (viewMode === 'masonry') return filteredProducts;
    return filteredProducts.slice(
      (currentPage - 1) * ITEMS_PER_PAGE,
      currentPage * ITEMS_PER_PAGE
    );
  }, [filteredProducts, currentPage, viewMode]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  }

  const masonryBreakpoints = {
    default: 2,
    // you can add more breakpoints here for different screen sizes
  };
  
  const masonryHeights = ['h-48', 'h-60', 'h-72', 'h-80', 'h-96'];

  if (productsLoading || categoriesLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader />
      </div>
    );
  }

  return (
    <div data-page="recipes" className="flex flex-col min-h-screen">
      <div className="flex flex-col p-6 space-y-8 bg-gray-50 flex-grow">
        <Header 
          title="Recipes" 
          onSearch={setSearchQuery}
          rightActionHref='/recipes/new'
        />

        <div className="space-y-4 -mt-4">
            <div className="flex items-center gap-2">
            <div className="relative flex-grow flex items-center bg-white rounded-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                <Input
                placeholder="Search recipes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-gray-400 placeholder:text-sm"
                />
            </div>
            <div className="flex items-center bg-white rounded-md p-1">
              <Button variant="ghost" size="icon" className={cn('h-8 w-8', viewMode === 'card' ? 'bg-gray-100' : '')} onClick={() => setViewMode('card')}>
                <LayoutGrid className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className={cn('h-8 w-8', viewMode === 'list' ? 'bg-gray-100' : '')} onClick={() => setViewMode('list')}>
                <List className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className={cn('h-8 w-8', viewMode === 'masonry' ? 'bg-gray-100' : '')} onClick={() => setViewMode('masonry')}>
                <LayoutDashboard className="h-4 w-4" />
              </Button>
            </div>
            <Button variant="ghost" size="icon" onClick={handleSort}>
                <ArrowUpDown className={cn('h-4 w-4 transition-transform', sortDirection === 'desc' ? 'rotate-180' : '')} />
            </Button>
            </div>
            <Carousel
                opts={{ align: 'start', loop: false, dragFree: true }}
                className="w-full no-scrollbar"
            >
                <CarouselContent className="-ml-2">
                {displayCategories.map(({ name, icon: Icon }) => (
                    <CarouselItem key={name} className="basis-auto pl-2">
                      <Button
                        onClick={() => setSelectedCategory(name)}
                        variant={selectedCategory === name ? 'default' : 'outline'}
                        className={cn(
                          'rounded-md h-[80px] w-[80px] p-2 flex flex-col justify-between items-start',
                          selectedCategory !== name && 'bg-white text-gray-700'
                        )}
                      >
                        <Icon className="h-4 w-4" />
                        <span className="text-xs font-semibold">{name}</span>
                      </Button>
                    </CarouselItem>
                ))}
                <CarouselItem className="basis-auto pl-2">
                  <Link href="/categories">
                    <Button variant="outline" className="bg-gray-200 text-gray-600 rounded-md h-[80px] w-[80px] p-0">
                      <MoreVertical className="h-5 w-5" />
                    </Button>
                  </Link>
                </CarouselItem>
                </CarouselContent>
            </Carousel>
        </div>

        <div className='space-y-4'>
          <div className="text-sm text-gray-500">
            Total <span className="font-bold">{filteredProducts.length}</span> recipes in <span className="font-bold">{selectedCategory}</span>
          </div>
            {viewMode === 'card' && (
            <div className="grid grid-cols-2 gap-4">
                {paginatedProducts.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    onDelete={handleDelete}
                    onDuplicate={handleDuplicate}
                />
                ))}
            </div>
            )}
            {viewMode === 'list' && (
            <div className="space-y-4">
                {paginatedProducts.map((product) => (
                <ProductListCard
                    key={product.id}
                    product={product}
                    onDelete={handleDelete}
                    onDuplicate={handleDuplicate}
                />
                ))}
            </div>
            )}
            {viewMode === 'masonry' && (
            <Masonry
                breakpointCols={masonryBreakpoints}
                className="my-masonry-grid"
                columnClassName="my-masonry-grid_column"
            >
                {paginatedProducts.map((product, index) => (
                <div key={product.id}>
                    <MasonryProductCard 
                    product={product} 
                    className={masonryHeights[index % masonryHeights.length]}
                    onDelete={handleDelete}
                    onDuplicate={handleDuplicate}
                    />
                </div>
                ))}
            </Masonry>
            )}
        </div>
      </div>

      {paginatedProducts.length > 0 && viewMode !== 'masonry' && (
        <div className="p-6 bg-gray-50">
          {pageCount > 1 ? (
            <Pagination
              currentPage={currentPage}
              pageCount={pageCount}
              onPageChange={handlePageChange}
            />
          ) : (
            <div className="flex justify-center items-center text-sm text-muted-foreground">
              1 / 1
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Pagination({ currentPage, pageCount, onPageChange }: { currentPage: number, pageCount: number, onPageChange: (page: number) => void }) {
  const getPageNumbers = () => {
    const pages = [];
    if (pageCount <= 5) {
      for (let i = 1; i <= pageCount; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, '...', pageCount);
      } else if (currentPage >= pageCount - 2) {
        pages.push(1, '...', pageCount - 3, pageCount - 2, pageCount - 1, pageCount);
      } else {
        pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', pageCount);
      }
    }
    return pages;
  };

  return (
    <div className="flex justify-center items-center space-x-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        Previous
      </Button>
      {getPageNumbers().map((page, index) =>
        typeof page === 'string' ? (
          <span key={`ellipsis-${index}`} className="px-1 py-2 text-sm">
            {page}
          </span>
        ) : (
          <Button
            key={page}
            variant={currentPage === page ? 'default' : 'outline'}
            size="sm"
            onClick={() => onPageChange(page)}
            className="w-9"
          >
            {page}
          </Button>
        )
      )}
      <Button
        variant="outline"
        size="sm"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === pageCount}
      >
        Next
      </Button>
    </div>
  );
}
```
---
### `src/components/FirebaseErrorListener.tsx`
---
```tsx
'use client';

import { useState, useEffect } from 'react';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

/**
 * An invisible component that listens for globally emitted 'permission-error' events.
 * It throws any received error to be caught by Next.js's global-error.tsx.
 */
export function FirebaseErrorListener() {
  // Use the specific error type for the state for type safety.
  const [error, setError] = useState<FirestorePermissionError | null>(null);

  useEffect(() => {
    // The callback now expects a strongly-typed error, matching the event payload.
    const handleError = (error: FirestorePermissionError) => {
      // Set error in state to trigger a re-render.
      setError(error);
    };

    // The typed emitter will enforce that the callback for 'permission-error'
    // matches the expected payload type (FirestorePermissionError).
    errorEmitter.on('permission-error', handleError);

    // Unsubscribe on unmount to prevent memory leaks.
    return () => {
      errorEmitter.off('permission-error', handleError);
    };
  }, []);

  // On re-render, if an error exists in state, throw it.
  if (error) {
    throw error;
  }

  // This component renders nothing.
  return null;
}
```
---
### `src/components/layout/ActionMenu.tsx`
---
```tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Pencil, Trash2, Copy, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AlertDialog, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { type Product } from '@/lib/types';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

interface ActionMenuProps {
  product: Product;
  onDelete: (id: string) => void;
  onDuplicate?: (id: string) => void;
  direction?: 'horizontal' | 'vertical' | 'vertical-down';
}

export function ActionMenu({ product, onDelete, onDuplicate, direction = 'horizontal' }: ActionMenuProps) {
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  const handleDeleteConfirm = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(product.id);
    setIsPopoverOpen(false);
  };

  const handleDuplicateConfirm = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onDuplicate) {
      onDuplicate(product.id);
    }
    setIsPopoverOpen(false);
  };
  
  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPopoverOpen(false);
  }

  const isVertical = direction === 'vertical' || direction === 'vertical-down';

  return (
    <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="text-black rounded-full h-8 w-8"
          onClick={(e) => {
            e.stopPropagation();
          }}
        >
          <MoreVertical className="h-4 w-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        side={direction === 'vertical-down' ? 'bottom' : (isVertical ? 'left' : 'top')}
        align={direction === 'vertical-down' ? 'end' : (isVertical ? 'center' : 'end')}
        sideOffset={direction === 'vertical-down' ? -28 : -28}
        alignOffset={direction === 'vertical-down' ? 0 : (isVertical ? 0 : 4)}
        className={cn(
          "w-auto bg-black border-none p-0 rounded-sm",
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={cn(
          "flex items-center",
          isVertical && 'flex-col'
        )}>
            <Link href={`/recipes/${product.id}/edit`} passHref legacyBehavior>
                <Button
                  as="a"
                  variant="ghost"
                  size="icon"
                  className="text-white h-8 w-8"
                  onClick={handleEditClick}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
            </Link>
            
            <div className={cn("bg-white/20", isVertical ? 'h-px w-full' : 'w-px h-5')} />

            {onDuplicate && (
                <>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                      <Button
                      variant="ghost"
                      size="icon"
                      className="text-white h-8 w-8"
                      onClick={(e) => e.stopPropagation()}
                      >
                      <Copy className="h-4 w-4" />
                      </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent onClick={(e) => e.stopPropagation()}>
                      <AlertDialogHeader>
                      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                          This will create a duplicate of this recipe.
                      </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                      <Button variant="outline" onClick={(e) => { e.stopPropagation(); setIsPopoverOpen(false); const trigger = e.currentTarget.closest('[data-radix-collection-item]')?.parentElement?.previousElementSibling; if(trigger instanceof HTMLElement) trigger.click()  }}>Cancel</Button>
                      <Button onClick={handleDuplicateConfirm}>
                          Duplicate
                      </Button>
                      </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
                <div className={cn("bg-white/20", isVertical ? 'h-px w-full' : 'w-px h-5')} />
                </>
            )}

            <AlertDialog>
                <AlertDialogTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className="text-red-500 h-8 w-8"
                    onClick={(e) => e.stopPropagation()}
                >
                    <Trash2 className="h-4 w-4" />
                </Button>
                </AlertDialogTrigger>
                <AlertDialogContent className="bg-destructive text-destructive-foreground" onClick={(e) => e.stopPropagation()}>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                    This will permanently delete this recipe.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <Button onClick={(e) => { e.stopPropagation(); setIsPopoverOpen(false); const trigger = e.currentTarget.closest('[data-radix-collection-item]')?.parentElement?.previousElementSibling; if(trigger instanceof HTMLElement) trigger.click()  }} className="bg-transparent text-white border-0 hover:bg-white/20">Cancel</Button>
                    <Button onClick={handleDeleteConfirm} className="bg-white text-black hover:bg-white/90">
                        Delete
                    </Button>
                </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
      </PopoverContent>
    </Popover>
  );
}
```
---
### `src/components/layout/Header.tsx`
---
```tsx
'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronLeft, Plus, Search, PersonStanding, X, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { MainMenu } from './MainMenu';
import { Input } from '@/components/ui/input';
import { useHydrated } from '@/hooks/use-hydrated';
import { format } from 'date-fns';

interface HeaderProps {
  title?: string;
  rightAction?: React.ReactNode;
  rightActionHref?: string;
  onSearch?: (query: string) => void;
  showSearch?: boolean;
}

export function Header({ title, rightAction, rightActionHref, onSearch, showSearch = true }: HeaderProps) {
  const pathname = usePathname();
  const isHydrated = useHydrated();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    if(onSearch) {
      onSearch(e.target.value);
    }
  };

  const renderRightAction = () => {
    if (rightAction !== undefined) {
      return rightAction;
    }
    if (rightActionHref) {
      return (
        <Link href={rightActionHref} passHref>
          <Button variant="ghost" size="icon">
            <Plus className="h-6 w-6" />
          </Button>
        </Link>
      );
    }
    return (
      <div className="flex items-center space-x-2">
        {showSearch && (
          <div className={cn("flex items-center transition-all duration-300", isSearchOpen ? 'w-48' : 'w-10')}>
            {!isSearchOpen ? (
              <Button variant="ghost" size="icon" className="h-10 w-10" onClick={() => setIsSearchOpen(true)}>
                  <Search className="h-5 w-5" />
              </Button>
            ) : (
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input 
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  className="w-full h-10 bg-white rounded-full pl-9 pr-8"
                />
                <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full" onClick={() => {
                    setIsSearchOpen(false);
                    setSearchQuery('');
                    if (onSearch) onSearch('');
                }}>
                    <X className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        )}
        <div className={cn('transition-opacity duration-300', isSearchOpen ? 'opacity-0 w-0' : 'opacity-100 w-auto')}>
            <DropdownMenu open={isMenuOpen} onOpenChange={setIsMenuOpen}>
                <DropdownMenuTrigger asChild>
                <Button variant={isMenuOpen ? "default" : "ghost"} size="icon" className={cn("rounded-full h-10 w-10", isMenuOpen && "bg-black hover:bg-black")}>
                    <Avatar className="h-10 w-10 ring-4 ring-white">
                        <AvatarFallback className={cn(isMenuOpen && "bg-black")}>
                            <PersonStanding className={cn("h-6 w-6 text-gray-500", isMenuOpen && "text-white")} />
                        </AvatarFallback>
                    </Avatar>
                </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-52 bg-black text-white border-none">
                <MainMenu />
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
      </div>
    );
  };
  
  const showBackButton = isHydrated && pathname !== '/';

  return (
    <header className="flex items-center justify-between min-h-[40px]">
      <div className="flex items-center flex-1">
        <div className='relative flex items-center'>
            {showBackButton && (
                <div className="relative h-10 w-10">
                    <Link href="/" passHref>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="absolute inset-0"
                    >
                        <ChevronLeft className="h-6 w-6" />
                    </Button>
                    </Link>
                </div>
            )}
        </div>
        <div className="flex-1">
            {title ? (
                <h1 className="font-serif text-2xl font-bold">{title}</h1>
            ): <span className="text-base text-foreground/80">&nbsp;</span>}
        </div>
      </div>

      {renderRightAction()}
    </header>
  );
}
```
---
### `src/components/layout/MainMenu.tsx`
---
```tsx
'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  LayoutGrid,
  ChefHat,
  Carrot,
  ChevronRight,
} from 'lucide-react';
import { DropdownMenuItem, DropdownMenuSeparator } from '../ui/dropdown-menu';
import { cn } from '@/lib/utils';

export function MainMenu() {

  const mainMenuItems = [
    { href: '/categories', icon: LayoutGrid, label: 'Categories' },
    { href: '/recipes', icon: ChefHat, label: 'Recipes' },
    { href: '/ingredients', icon: Carrot, label: 'Ingredients' },
  ];

  return (
    <div className="p-1">
      <nav>
        <ul className="space-y-1">
          {mainMenuItems.map((item, index) => (
            <li key={index}>
              <DropdownMenuItem asChild className="focus:bg-transparent focus:text-white">
                <Link href={item.href} passHref>
                  <Button
                    variant="ghost"
                    className="w-full justify-between text-base h-11 px-3 text-white hover:bg-transparent"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </Link>
              </DropdownMenuItem>
            </li>
          ))}
        </ul>
      </nav>
      <DropdownMenuSeparator className="bg-white/20 my-2" />
      <DropdownMenuItem disabled className="px-5 text-xs text-white opacity-100 focus:bg-transparent cursor-default hover:bg-transparent">
        v1.01.2026
      </DropdownMenuItem>
    </div>
  );
}
```
---
### `src/lib/icons.ts`
---
```ts
import {
  type LucideIcon,
  Cake,
  Cookie,
  Donut,
  Croissant,
  IceCream,
  Candy,
  Coffee,
  Slice,
  Bean,
  Apple,
  Grape,
  Cherry,
  Banana,
  Carrot,
  Milk,
  Egg,
  Wheat,
  Utensils,
  UtensilsCrossed,
  ChefHat,
  Blend,
  ShoppingBag,
  ShoppingCart,
  Store,
  Gift,
  PartyPopper,
  Bookmark,
  Star,
  Sun,
  Moon,
  Sparkles,
  Flame,
  Flower,
  Leaf,
  Package,
  Box,
  Award,
  Trophy,
  Medal,
  Smile,
  Laugh,
  Vegan,
  Wind,
  ShoppingBasket,
  GlassWater,
  Calendar,
  Clock,
  List,
  Archive,
  Armchair,
  Lamp,
  Square,
  Circle,
  Triangle,
  Pentagon,
  Wine,
  Wallet,
  Thermometer,
  AlarmClock,
} from 'lucide-react';

export const iconMap: { [key: string]: LucideIcon } = {
  Cake,
  Cookie,
  Donut,
  Croissant,
  IceCream,
  Candy,
  Coffee,
  Slice,
  Bean,
  Apple,
  Grape,
  Cherry,
  Banana,
  Carrot,
  Milk,
  Egg,
  Wheat,
  Utensils,
  UtensilsCrossed,
  ChefHat,
  Blend,
  ShoppingBag,
  ShoppingCart,
  Store,
  Gift,
  PartyPopper,
  Bookmark,
  Star,
  Sun,
  Moon,
  Sparkles,
  Flame,
  Flower,
  Leaf,
  Package,
  Box,
  Award,
  Trophy,
  Medal,
  Smile,
  Laugh,
  Vegan,
  Wind,
  ShoppingBasket,
  GlassWater,
  Calendar,
  Clock,
  List,
  Archive,
  Armchair,
  Lamp,
  Square,
  Circle,
  Triangle,
  Pentagon,
  Wine,
  Wallet,
  Thermometer,
  AlarmClock,
};

export const iconList = Object.keys(iconMap).sort();
```
---
### `src/lib/types.ts`
---
```ts
import { type LucideIcon } from 'lucide-react';
import { FieldValue } from 'firebase/firestore';

export type RecipeIngredientItem = {
  id: string;
  name: string;
  quantity: string;
  unit: string;
};

export type Product = {
  id: string;
  name: string;
  source: string;
  imageUrl: string;
  imageHint: string;
  featured: boolean;
  category?: string;
  description?: string | null;
  ingredients?: RecipeIngredientItem[];
  instructions?: string[];
  yieldPerPortion?: number | null;
  cookingTime?: number | null;
  ovenTemperature?: number | null;
  cost?: number;
  createdAt?: FieldValue | Date;
  updatedAt?: FieldValue | Date;
};

export type Category = {
    id: string;
    name: string;
    icon: string; // Icon name as string
};

export type DisplayCategory = {
    id: string;
    name: string;
    icon: LucideIcon;
};

export type Ingredient = {
    id: string;
    name: string;
    weight?: number;
    unit?: 'g' | 'kg' | 'ml' | 'L' | 'oz' | 'pcs';
    price?: number;
    currency?: 'Rp' | '$';
    stock?: number;
};

export type DisplayIngredient = {
    id: string;
    name: string;
    weight?: number;
    unit?: 'g' | 'kg' | 'ml' | 'L' | 'oz' | 'pcs';
    price?: number;
    currency?: 'Rp' | '$';
    stock?: number;
};
```
---
### `src/lib/utils.ts`
---
```ts
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```
---
### `tailwind.config.ts`
---
```ts
import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      spacing: {},
      fontFamily: {
        body: ['var(--font-manrope)', 'sans-serif'],
        serif: ['var(--font-playfair-display)', 'serif'],
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.2' },
        },
        wave: {
          '0%, 40%, 100%': { transform: 'translateY(0)' },
          '20%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        pulse: 'pulse 1.2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        wave: 'wave 1.2s ease-in-out infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
```
---
### `tsconfig.json`
---
```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": [
      "dom",
      "dom.iterable",
      "esnext"
    ],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": [
        "./src/*"
      ]
    },
    "types": []
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts"
  ],
  "exclude": [
    "node_modules"
  ]
}
```
---
### `src/firebase/auth/use-user.tsx`
---
```tsx
'use client';

import { User } from 'firebase/auth';

export interface UserHookResult {
  user: User | null;
  isUserLoading: boolean;
  userError: Error | null;
}

export const useUser = (): UserHookResult => {
  // Always return a non-authenticated state as login is disabled.
  return { user: null, isUserLoading: false, userError: null };
};
```
---
### `src/firebase/client-provider.tsx`
---
```tsx
'use client';

import React, { useMemo, type ReactNode } from 'react';
import { FirebaseProvider } from '@/firebase/provider';
import { initializeFirebase } from '@/firebase';

interface FirebaseClientProviderProps {
  children: ReactNode;
}

export function FirebaseClientProvider({ children }: FirebaseClientProviderProps) {
  const firebaseServices = useMemo(() => {
    // Initialize Firebase on the client side, once per component mount.
    return initializeFirebase();
  }, []); // Empty dependency array ensures this runs only once on mount

  return (
    <FirebaseProvider
      firebaseApp={firebaseServices.firebaseApp}
      auth={firebaseServices.auth}
      firestore={firebaseServices.firestore}
    >
      {children}
    </FirebaseProvider>
  );
}
```
---
### `src/firebase/config.ts`
---
```ts
export const firebaseConfig = {
  "projectId": "studio-5380243305-7b326",
  "appId": "1:151944397418:web:14dd3869b986d0cb494013",
  "apiKey": "AIzaSyDuovROCifQRmnQSaA-GfI3lADf5yT_UBI",
  "authDomain": "studio-5380243305-7b326.firebaseapp.com",
  "storageBucket": "studio-5380243305-7b326.appspot.com",
  "measurementId": "",
  "messagingSenderId": "151944397418"
};
```
---
### `src/firebase/error-emitter.ts`
---
```ts
'use client';
import { FirestorePermissionError } from '@/firebase/errors';

/**
 * Defines the shape of all possible events and their corresponding payload types.
 * This centralizes event definitions for type safety across the application.
 */
export interface AppEvents {
  'permission-error': FirestorePermissionError;
}

// A generic type for a callback function.
type Callback<T> = (data: T) => void;

/**
 * A strongly-typed pub/sub event emitter.
 * It uses a generic type T that extends a record of event names to payload types.
 */
function createEventEmitter<T extends Record<string, any>>() {
  // The events object stores arrays of callbacks, keyed by event name.
  // The types ensure that a callback for a specific event matches its payload type.
  const events: { [K in keyof T]?: Array<Callback<T[K]>> } = {};

  return {
    /**
     * Subscribe to an event.
     * @param eventName The name of the event to subscribe to.
     * @param callback The function to call when the event is emitted.
     */
    on<K extends keyof T>(eventName: K, callback: Callback<T[K]>) {
      if (!events[eventName]) {
        events[eventName] = [];
      }
      events[eventName]?.push(callback);
    },

    /**
     * Unsubscribe from an event.
     * @param eventName The name of the event to unsubscribe from.
     * @param callback The specific callback to remove.
     */
    off<K extends keyof T>(eventName: K, callback: Callback<T[K]>) {
      if (!events[eventName]) {
        return;
      }
      events[eventName] = events[eventName]?.filter(cb => cb !== callback);
    },

    /**
     * Publish an event to all subscribers.
     * @param eventName The name of the event to emit.
     * @param data The data payload that corresponds to the event's type.
     */
    emit<K extends keyof T>(eventName: K, data: T[K]) {
      if (!events[eventName]) {
        return;
      }
      events[eventName]?.forEach(callback => callback(data));
    },
  };
}

// Create and export a singleton instance of the emitter, typed with our AppEvents interface.
export const errorEmitter = createEventEmitter<AppEvents>();
```
---
### `src/firebase/errors.ts`
---
```ts
'use client';
import { getAuth, type User } from 'firebase/auth';

type SecurityRuleContext = {
  path: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete' | 'write';
  requestResourceData?: any;
};

interface FirebaseAuthToken {
  name: string | null;
  email: string | null;
  email_verified: boolean;
  phone_number: string | null;
  sub: string;
  firebase: {
    identities: Record<string, string[]>;
    sign_in_provider: string;
    tenant: string | null;
  };
}

interface FirebaseAuthObject {
  uid: string;
  token: FirebaseAuthToken;
}

interface SecurityRuleRequest {
  auth: FirebaseAuthObject | null;
  method: string;
  path: string;
  resource?: {
    data: any;
  };
}

/**
 * Builds a security-rule-compliant auth object from the Firebase User.
 * @param currentUser The currently authenticated Firebase user.
 * @returns An object that mirrors request.auth in security rules, or null.
 */
function buildAuthObject(currentUser: User | null): FirebaseAuthObject | null {
  if (!currentUser) {
    return null;
  }

  const token: FirebaseAuthToken = {
    name: currentUser.displayName,
    email: currentUser.email,
    email_verified: currentUser.emailVerified,
    phone_number: currentUser.phoneNumber,
    sub: currentUser.uid,
    firebase: {
      identities: currentUser.providerData.reduce((acc, p) => {
        if (p.providerId) {
          acc[p.providerId] = [p.uid];
        }
        return acc;
      }, {} as Record<string, string[]>),
      sign_in_provider: currentUser.providerData[0]?.providerId || 'custom',
      tenant: currentUser.tenantId,
    },
  };

  return {
    uid: currentUser.uid,
    token: token,
  };
}

/**
 * Builds the complete, simulated request object for the error message.
 * It safely tries to get the current authenticated user.
 * @param context The context of the failed Firestore operation.
 * @returns A structured request object.
 */
function buildRequestObject(context: SecurityRuleContext): SecurityRuleRequest {
  let authObject: FirebaseAuthObject | null = null;
  try {
    // Safely attempt to get the current user.
    const firebaseAuth = getAuth();
    const currentUser = firebaseAuth.currentUser;
    if (currentUser) {
      authObject = buildAuthObject(currentUser);
    }
  } catch {
    // This will catch errors if the Firebase app is not yet initialized.
    // In this case, we'll proceed without auth information.
  }

  return {
    auth: authObject,
    method: context.operation,
    path: `/databases/(default)/documents/${context.path}`,
    resource: context.requestResourceData ? { data: context.requestResourceData } : undefined,
  };
}

/**
 * Builds the final, formatted error message for the LLM.
 * @param requestObject The simulated request object.
 * @returns A string containing the error message and the JSON payload.
 */
function buildErrorMessage(requestObject: SecurityRuleRequest): string {
  return `Missing or insufficient permissions: The following request was denied by Firestore Security Rules:
${JSON.stringify(requestObject, null, 2)}`;
}

/**
 * A custom error class designed to be consumed by an LLM for debugging.
 * It structures the error information to mimic the request object
 * available in Firestore Security Rules.
 */
export class FirestorePermissionError extends Error {
  public readonly request: SecurityRuleRequest;

  constructor(context: SecurityRuleContext) {
    const requestObject = buildRequestObject(context);
    super(buildErrorMessage(requestObject));
    this.name = 'FirebaseError';
    this.request = requestObject;
  }
}
```
---
### `src/firebase/firestore/use-collection.tsx`
---
```tsx
'use client';

import { useState, useEffect, useRef } from 'react';
import {
  Query,
  onSnapshot,
  DocumentData,
  FirestoreError,
  QuerySnapshot,
  CollectionReference,
} from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

/** Utility type to add an 'id' field to a given type T. */
export type WithId<T> = T & { id: string };

/**
 * Interface for the return value of the useCollection hook.
 * @template T Type of the document data.
 */
export interface UseCollectionResult<T> {
  data: WithId<T>[] | null; // Document data with ID, or null.
  isLoading: boolean;       // True if loading.
  error: FirestoreError | Error | null; // Error object, or null.
}

/* Internal implementation of Query:
  https://github.com/firebase/firebase-js-sdk/blob/c5f08a9bc5da0d2b0207802c972d53724ccef055/packages/firestore/src/lite-api/reference.ts#L143
*/
export interface InternalQuery extends Query<DocumentData> {
  _query: {
    path: {
      canonicalString(): string;
      toString(): string;
    }
  }
}

/**
 * React hook to subscribe to a Firestore collection or query in real-time.
 * Handles nullable references/queries.
 * 
 *
 * IMPORTANT! YOU MUST MEMOIZE the inputted memoizedTargetRefOrQuery or BAD THINGS WILL HAPPEN
 * use useMemo to memoize it per React guidence.  Also make sure that it's dependencies are stable
 * references
 *  
 * @template T Optional type for document data. Defaults to any.
 * @param {CollectionReference<DocumentData> | Query<DocumentData> | null | undefined} targetRefOrQuery -
 * The Firestore CollectionReference or Query. Waits if null/undefined.
 * @returns {UseCollectionResult<T>} Object with data, isLoading, error.
 */
export function useCollection<T = any>(
    memoizedTargetRefOrQuery: ((CollectionReference<DocumentData> | Query<DocumentData>) & {__memo?: boolean})  | null | undefined,
): UseCollectionResult<T> {
  type ResultItemType = WithId<T>;
  type StateDataType = ResultItemType[] | null;

  const [data, setData] = useState<StateDataType>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<FirestoreError | Error | null>(null);

  useEffect(() => {
    if (!memoizedTargetRefOrQuery) {
      setData(null);
      setIsLoading(false);
      setError(null);
      return;
    }

    setIsLoading(true);
    setError(null);

    const unsubscribe = onSnapshot(
      memoizedTargetRefOrQuery,
      (snapshot: QuerySnapshot<DocumentData>) => {
        const results: ResultItemType[] = [];
        for (const doc of snapshot.docs) {
          results.push({ ...(doc.data() as T), id: doc.id });
        }
        setData(results);
        setError(null);
        setIsLoading(false);
      },
      (error: FirestoreError) => {
        // This logic extracts the path from either a ref or a query
        const path: string =
          memoizedTargetRefOrQuery.type === 'collection'
            ? (memoizedTargetRefOrQuery as CollectionReference).path
            : (memoizedTargetRefOrQuery as unknown as InternalQuery)._query.path.canonicalString()

        const contextualError = new FirestorePermissionError({
          operation: 'list',
          path,
        })

        setError(contextualError)
        setData(null)
        setIsLoading(false)

        // trigger global error propagation
        errorEmitter.emit('permission-error', contextualError);
      }
    );

    return () => unsubscribe();
  }, [memoizedTargetRefOrQuery]); // Re-run if the target query/reference changes.
  
  if(memoizedTargetRefOrQuery && !memoizedTargetRefOrQuery.__memo) {
    throw new Error(memoizedTargetRefOrQuery + ' was not properly memoized using useMemoFirebase');
  }

  return { data, isLoading, error };
}
```
---
### `src/firebase/firestore/use-doc.tsx`
---
```tsx
'use client';
    
import { useState, useEffect } from 'react';
import {
  DocumentReference,
  onSnapshot,
  DocumentData,
  FirestoreError,
  DocumentSnapshot,
} from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

/** Utility type to add an 'id' field to a given type T. */
type WithId<T> = T & { id: string };

/**
 * Interface for the return value of the useDoc hook.
 * @template T Type of the document data.
 */
export interface UseDocResult<T> {
  data: WithId<T> | null; // Document data with ID, or null.
  isLoading: boolean;       // True if loading.
  error: FirestoreError | Error | null; // Error object, or null.
}

/**
 * React hook to subscribe to a single Firestore document in real-time.
 * Handles nullable references.
 * 
 * IMPORTANT! YOU MUST MEMOIZE the inputted memoizedTargetRefOrQuery or BAD THINGS WILL HAPPEN
 * use useMemo to memoize it per React guidence.  Also make sure that it's dependencies are stable
 * references
 *
 *
 * @template T Optional type for document data. Defaults to any.
 * @param {DocumentReference<DocumentData> | null | undefined} docRef -
 * The Firestore DocumentReference. Waits if null/undefined.
 * @returns {UseDocResult<T>} Object with data, isLoading, error.
 */
export function useDoc<T = any>(
  memoizedDocRef: DocumentReference<DocumentData> | null | undefined,
): UseDocResult<T> {
  type StateDataType = WithId<T> | null;

  const [data, setData] = useState<StateDataType>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<FirestoreError | Error | null>(null);

  useEffect(() => {
    if (!memoizedDocRef) {
      setData(null);
      setIsLoading(false);
      setError(null);
      return;
    }

    setIsLoading(true);
    setError(null);

    const unsubscribe = onSnapshot(
      memoizedDocRef,
      (snapshot: DocumentSnapshot<DocumentData>) => {
        if (snapshot.exists()) {
          setData({ ...(snapshot.data() as T), id: snapshot.id });
        } else {
          // Document does not exist
          setData(null);
        }
        setError(null); // Clear any previous error on successful snapshot (even if doc doesn't exist)
        setIsLoading(false);
      },
      (error: FirestoreError) => {
        const contextualError = new FirestorePermissionError({
          operation: 'get',
          path: memoizedDocRef.path,
        })

        setError(contextualError)
        setData(null)
        setIsLoading(false)

        // trigger global error propagation
        errorEmitter.emit('permission-error', contextualError);
      }
    );

    return () => unsubscribe();
  }, [memoizedDocRef]); // Re-run if the memoizedDocRef changes.

  return { data, isLoading, error };
}
```
---
### `src/firebase/index.ts`
---
```ts
'use client';

import { firebaseConfig } from '@/firebase/config';
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore'

// IMPORTANT: DO NOT MODIFY THIS FUNCTION
export function initializeFirebase() {
  if (!getApps().length) {
    // Important! initializeApp() is called without any arguments because Firebase App Hosting
    // integrates with the initializeApp() function to provide the environment variables needed to
    // populate the FirebaseOptions in production. It is critical that we attempt to call initializeApp()
    // without arguments.
    let firebaseApp;
    try {
      // Attempt to initialize via Firebase App Hosting environment variables
      firebaseApp = initializeApp();
    } catch (e) {
      // Only warn in production because it's normal to use the firebaseConfig to initialize
      // during development
      if (process.env.NODE_ENV === "production") {
        console.warn('Automatic initialization failed. Falling back to firebase config object.', e);
      }
      firebaseApp = initializeApp(firebaseConfig);
    }

    return getSdks(firebaseApp);
  }

  // If already initialized, return the SDKs with the already initialized App
  return getSdks(getApp());
}

export function getSdks(firebaseApp: FirebaseApp) {
  return {
    firebaseApp,
    auth: getAuth(firebaseApp),
    firestore: getFirestore(firebaseApp),
  };
}

export * from './provider';
export * from './client-provider';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './non-blocking-updates';
export * from './non-blocking-login';
export * from './errors';
export * from './error-emitter';
export * from './auth/use-user';
```
---
### `src/firebase/non-blocking-login.tsx`
---
```tsx
'use client';
import {
  Auth, // Import Auth type for type hinting
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  // Assume getAuth and app are initialized elsewhere
} from 'firebase/auth';

/** Initiate anonymous sign-in (non-blocking). */
export function initiateAnonymousSignIn(authInstance: Auth): void {
  // CRITICAL: Call signInAnonymously directly. Do NOT use 'await signInAnonymously(...)'.
  signInAnonymously(authInstance);
  // Code continues immediately. Auth state change is handled by onAuthStateChanged listener.
}

/** Initiate email/password sign-up (non-blocking). */
export function initiateEmailSignUp(authInstance: Auth, email: string, password: string): void {
  // CRITICAL: Call createUserWithEmailAndPassword directly. Do NOT use 'await createUserWithEmailAndPassword(...)'.
  createUserWithEmailAndPassword(authInstance, email, password);
  // Code continues immediately. Auth state change is handled by onAuthStateChanged listener.
}

/** Initiate email/password sign-in (non-blocking). */
export function initiateEmailSignIn(authInstance: Auth, email: string, password: string): void {
  // CRITICAL: Call signInWithEmailAndPassword directly. Do NOT use 'await signInWithEmailAndPassword(...)'.
  signInWithEmailAndPassword(authInstance, email, password);
  // Code continues immediately. Auth state change is handled by onAuthStateChanged listener.
}
```
---
### `src/firebase/non-blocking-updates.tsx`
---
```tsx
'use client';
    
import {
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  CollectionReference,
  DocumentReference,
  SetOptions,
} from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import {FirestorePermissionError} from '@/firebase/errors';

/**
 * Initiates a setDoc operation for a document reference.
 * Does NOT await the write operation internally.
 */
export function setDocumentNonBlocking(docRef: DocumentReference, data: any, options: SetOptions) {
  setDoc(docRef, data, options).catch(error => {
    errorEmitter.emit(
      'permission-error',
      new FirestorePermissionError({
        path: docRef.path,
        operation: 'write', // or 'create'/'update' based on options
        requestResourceData: data,
      })
    )
  })
  // Execution continues immediately
}


/**
 * Initiates an addDoc operation for a collection reference.
 * Does NOT await the write operation internally.
 * Returns the Promise for the new doc ref, but typically not awaited by caller.
 */
export function addDocumentNonBlocking(colRef: CollectionReference, data: any) {
  const promise = addDoc(colRef, data)
    .catch(error => {
      errorEmitter.emit(
        'permission-error',
        new FirestorePermissionError({
          path: colRef.path,
          operation: 'create',
          requestResourceData: data,
        })
      )
    });
  return promise;
}


/**
 * Initiates an updateDoc operation for a document reference.
 * Does NOT await the write operation internally.
 */
export function updateDocumentNonBlocking(docRef: DocumentReference, data: any) {
  updateDoc(docRef, data)
    .catch(error => {
      errorEmitter.emit(
        'permission-error',
        new FirestorePermissionError({
          path: docRef.path,
          operation: 'update',
          requestResourceData: data,
        })
      )
    });
}


/**
 * Initiates a deleteDoc operation for a document reference.
 * Does NOT await the write operation internally.
 */
export function deleteDocumentNonBlocking(docRef: DocumentReference) {
  deleteDoc(docRef)
    .catch(error => {
      errorEmitter.emit(
        'permission-error',
        new FirestorePermissionError({
          path: docRef.path,
          operation: 'delete',
        })
      )
    });
}
```
---
### `src/firebase/provider.tsx`
---
```tsx
'use client';

import React, { DependencyList, createContext, useContext, ReactNode, useMemo, useEffect, useState } from 'react';
import { FirebaseApp } from 'firebase/app';
import { Firestore } from 'firebase/firestore';
import { Auth, User } from 'firebase/auth';
import { FirebaseErrorListener } from '@/components/FirebaseErrorListener';
import { useUser, type UserHookResult } from './auth/use-user';

interface FirebaseProviderProps {
  children: ReactNode;
  firebaseApp: FirebaseApp;
  firestore: Firestore;
  auth: Auth;
}

// Combined state for the Firebase context
export interface FirebaseContextState {
  areServicesAvailable: boolean;
  firebaseApp: FirebaseApp | null;
  firestore: Firestore | null;
  auth: Auth | null;
}

// Return type for useFirebase()
export interface FirebaseServices {
  firebaseApp: FirebaseApp;
  firestore: Firestore;
  auth: Auth;
}

// React Context
export const FirebaseContext = createContext<FirebaseContextState | undefined>(undefined);

/**
 * FirebaseProvider manages and provides Firebase services.
 */
export const FirebaseProvider: React.FC<Partial<FirebaseProviderProps>> = ({
  children,
  firebaseApp,
  firestore,
  auth,
}) => {
  const contextValue = useMemo((): FirebaseContextState => {
    const servicesAvailable = !!(firebaseApp && firestore && auth);
    return {
      areServicesAvailable: servicesAvailable,
      firebaseApp: servicesAvailable ? firebaseApp : null,
      firestore: servicesAvailable ? firestore : null,
      auth: servicesAvailable ? auth : null,
    };
  }, [firebaseApp, firestore, auth]);

  return (
    <FirebaseContext.Provider value={contextValue}>
      <FirebaseErrorListener />
      {children}
    </FirebaseContext.Provider>
  );
};

/**
 * Hook to access core Firebase services.
 * Throws error if core services are not available or used outside provider.
 */
export const useFirebase = (): FirebaseServices => {
  const context = useContext(FirebaseContext);

  if (context === undefined) {
    throw new Error('useFirebase must be used within a FirebaseProvider.');
  }

  if (!context.areServicesAvailable || !context.firebaseApp || !context.firestore || !context.auth) {
    throw new Error('Firebase core services not available. Check FirebaseProvider props.');
  }

  return {
    firebaseApp: context.firebaseApp,
    firestore: context.firestore,
    auth: context.auth,
  };
};

/** Hook to access Firebase Auth instance. */
export const useAuth = (): Auth => {
  const { auth } = useFirebase();
  return auth;
};

/** Hook to access Firestore instance. */
export const useFirestore = (): Firestore => {
  const { firestore } = useFirebase();
  return firestore;
};

/** Hook to access Firebase App instance. */
export const useFirebaseApp = (): FirebaseApp => {
  const { firebaseApp } = useFirebase();
  return firebaseApp;
};

type MemoFirebase <T> = T & {__memo?: boolean};

export function useMemoFirebase<T>(factory: () => T, deps: DependencyList): T | (MemoFirebase<T>) {
  const memoized = useMemo(factory, deps);
  
  if(typeof memoized !== 'object' || memoized === null) return memoized;
  (memoized as MemoFirebase<T>).__memo = true;
  
  return memoized;
}
```
---
### `src/hooks/use-categories.ts`
---
```ts
'use client';

import { useMemo } from 'react';
import { type Category } from '@/lib/types';
import {
  useCollection,
  useFirestore,
  useMemoFirebase,
  addDocumentNonBlocking,
  deleteDocumentNonBlocking,
  updateDocumentNonBlocking,
} from '@/firebase';
import { collection, where, query, getDocs } from 'firebase/firestore';

export function useCategories() {
  const firestore = useFirestore();

  const categoriesCollection = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'categories');
  }, [firestore]);

  const {
    data: categoriesData,
    isLoading: loading,
    error,
  } = useCollection<Category>(categoriesCollection);

  const categories = useMemo(() => {
    const userCategories = categoriesData || [];
    const specialCategories: Category[] = [
      { id: 'uncategorized', name: 'Uncategorized', icon: 'Archive' },
    ];
    // Add "All" category for filtering purposes in other pages, but not for display here
    const allCategoriesForFiltering = [{ id: 'all', name: 'All', icon: 'List' }, ...specialCategories, ...userCategories];
    
    // The component using this hook can decide to filter out 'All' if not needed for display
    return allCategoriesForFiltering;

  }, [categoriesData]);
  
  const displayableCategories = useMemo(() => {
    return categories.filter(c => c.name !== 'All');
  }, [categories]);


  const addCategory = (name: string, icon: string) => {
    if (!categoriesCollection) return;
    // Don't add if it already exists
    if (categories.find((c) => c.name.toLowerCase() === name.toLowerCase())) {
      return;
    }
    addDocumentNonBlocking(categoriesCollection, { name, icon });
  };

  const deleteCategory = async (name: string) => {
    if (!categoriesCollection) return;
    const q = query(categoriesCollection, where('name', '==', name));
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
      deleteDocumentNonBlocking(doc.ref);
    });
  };

  const updateCategory = async (
    oldName: string,
    newName: string,
    newIcon?: string
  ) => {
    if (!categoriesCollection) return;
    const q = query(categoriesCollection, where('name', '==', oldName));
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((document) => {
      const updateData: { name: string; icon?: string } = { name: newName };
      if (newIcon) {
        updateData.icon = newIcon;
      }
      updateDocumentNonBlocking(document.ref, updateData);
    });
  };

  return {
    categories: displayableCategories, // Expose only displayable categories by default
    allCategories: categories, // Expose all categories for filtering purposes
    loading,
    error,
    addCategory,
    deleteCategory,
    updateCategory,
  };
}
```
---
### `src/hooks/use-hydrated.ts`
---
```ts
'use client';

import { useState, useEffect } from 'react';

/**
 * A custom hook that returns `true` only after the component has mounted on the client.
 * This is useful for preventing hydration mismatches when rendering content that
 * should only be visible on the client (e.g., UI that depends on window, localStorage, or other browser-only APIs).
 *
 * @returns {boolean} `true` if the component is hydrated, otherwise `false`.
 */
export function useHydrated() {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  return isHydrated;
}
```
---
### `src/hooks/use-ingredients.ts`
---
```ts
'use client';

import { useMemo } from 'react';
import { type Ingredient } from '@/lib/types';
import {
  useCollection,
  useFirestore,
  useMemoFirebase,
  addDocumentNonBlocking,
  deleteDocumentNonBlocking,
  updateDocumentNonBlocking,
} from '@/firebase';
import { collection, query, where, getDocs, doc, runTransaction } from 'firebase/firestore';

export function useIngredients() {
  const firestore = useFirestore();

  const ingredientsCollection = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'ingredients');
  }, [firestore]);

  const {
    data: ingredientsData,
    isLoading: loading,
    error,
  } = useCollection<Ingredient>(ingredientsCollection);

  const ingredients = useMemo(() => {
    return ingredientsData || [];
  }, [ingredientsData]);

  const addIngredient = (ingredientData: Omit<Ingredient, 'id'>) => {
    if (!ingredientsCollection) return;
    // Don't add if it already exists
    if (ingredients.find((i) => i.name.toLowerCase() === ingredientData.name.toLowerCase())) {
      return;
    }
    addDocumentNonBlocking(ingredientsCollection, ingredientData);
  };

  const deleteIngredient = async (name: string) => {
    if (!ingredientsCollection) return;
    const q = query(ingredientsCollection, where('name', '==', name));
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((doc) => {
      deleteDocumentNonBlocking(doc.ref);
    });
  };

  const updateIngredient = async (
    oldName: string,
    ingredientData: Partial<Omit<Ingredient, 'id'>>
  ) => {
    if (!ingredientsCollection) return;
    const q = query(ingredientsCollection, where('name', '==', oldName));
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((document) => {
      updateDocumentNonBlocking(document.ref, ingredientData);
    });
  };

  const updateStock = async (ingredientId: string, amount: number) => {
    if (!firestore) return;
    const ingredientRef = doc(firestore, 'ingredients', ingredientId);

    try {
      await runTransaction(firestore, async (transaction) => {
        const ingredientDoc = await transaction.get(ingredientRef);
        if (!ingredientDoc.exists()) {
          throw "Document does not exist!";
        }
        const currentStock = ingredientDoc.data().stock || 0;
        const newStock = Math.max(0, currentStock + amount);
        transaction.update(ingredientRef, { stock: newStock });
      });
    } catch (e) {
      console.error("Transaction failed: ", e);
    }
  };

  return {
    ingredients,
    loading,
    error,
    addIngredient,
    deleteIngredient,
    updateIngredient,
    updateStock,
  };
}
```
---
### `src/hooks/use-mobile.tsx`
---
```tsx
import * as React from "react"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    mql.addEventListener("change", onChange)
    setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    return () => mql.removeEventListener("change", onChange)
  }, [])

  return !!isMobile
}
```
---
### `src/hooks/use-products.ts`
---
```ts
'use client';

import { useMemo } from 'react';
import { type Product } from '@/lib/types';
import {
  useCollection,
  useFirestore,
  useMemoFirebase,
  addDocumentNonBlocking,
  deleteDocumentNonBlocking,
} from '@/firebase';
import { collection, doc, query, where, getDocs, addDoc, updateDoc, Timestamp, serverTimestamp } from 'firebase/firestore';


const capitalizeWords = (str: string) => {
  if (!str) return '';
  return str.replace(/\b\w/g, char => char.toUpperCase());
};

export function useProducts() {
  const firestore = useFirestore();

  const recipesCollection = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'recipes');
  }, [firestore]);

  const {
    data: products,
    isLoading: loading,
    error,
  } = useCollection<Product>(recipesCollection);

  const toggleFavorite = (id: string) => {
    const product = products?.find((p) => p.id === id);
    if (!product || !firestore) return;

    const recipeRef = doc(firestore, 'recipes', id);
    updateDoc(recipeRef, { featured: !product.featured });
  };
  
  const addProduct = async (newProductData: Omit<Product, 'id'>) => {
    if (!recipesCollection) throw new Error("Recipes collection not available");
    const docRef = await addDoc(recipesCollection, newProductData);
    return docRef.id;
  };
  
  const updateProduct = async (id: string, updatedData: Partial<Product>) => {
    if (!firestore) return;
    const recipeRef = doc(firestore, 'recipes', id);
    const dataWithTimestamp = { ...updatedData, updatedAt: serverTimestamp() };
    await updateDoc(recipeRef, dataWithTimestamp);
  };
  
  const deleteProduct = (id: string) => {
    if (!firestore) return;
    const recipeRef = doc(firestore, 'recipes', id);
    deleteDocumentNonBlocking(recipeRef);
  };


  const deleteCategory = (categoryName: string) => {
    if (!products || !firestore) return;
    products.forEach((p) => {
      if (p.category === categoryName) {
        const recipeRef = doc(firestore, 'recipes', p.id);
        updateDoc(recipeRef, { category: 'Uncategorized', updatedAt: serverTimestamp() });
      }
    });
  };

  const updateCategory = async (oldCategoryName: string, newCategoryName: string) => {
    if (!recipesCollection) return;
    const q = query(recipesCollection, where('category', '==', oldCategoryName));
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach((document) => {
      updateDoc(document.ref, { category: newCategoryName, updatedAt: serverTimestamp() });
    });
  };
  
  const duplicateProduct = async (id: string) => {
    if (!products || !recipesCollection) return;
    
    const productToDuplicate = products.find(p => p.id === id);
    if (!productToDuplicate) return;

    // Find the base name without the (n) suffix
    const baseName = productToDuplicate.name.replace(/\s\(\d+\)$/, '');

    // Find all recipes with the same base name to determine the next number
    const existingDuplicates = products.filter(p => p.name.startsWith(baseName));
    let nextNumber = 1;
    const regex = new RegExp(`^${baseName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:\\s\\((\\d+)\\))?$`);

    existingDuplicates.forEach(p => {
        const match = p.name.match(regex);
        if (match) {
            const num = match[1] ? parseInt(match[1], 10) : 0;
            if (num >= nextNumber) {
                nextNumber = num + 1;
            }
        }
    });

    const newName = `${baseName} (${nextNumber})`;
    
    const { id: oldId, createdAt, updatedAt, ...restOfProduct } = productToDuplicate;

    const newProductData: Omit<Product, 'id'> = {
      ...restOfProduct,
      name: newName,
      featured: false, // Duplicated recipes are not featured by default
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    
    await addProduct(newProductData);
  };

  const featuredProducts = useMemo(() => {
    return products?.filter((p) => p.featured) || [];
  }, [products]);

  const newestProducts = useMemo(() => {
    if (!products) return [];
    return [...products]
      .sort((a, b) => {
        const timeA = a.updatedAt || a.createdAt;
        const timeB = b.updatedAt || b.createdAt;

        const dateA = timeA ? (timeA as Timestamp).toDate() : null;
        const dateB = timeB ? (timeB as Timestamp).toDate() : null;

        if (dateB && dateA) {
          return dateB.getTime() - dateA.getTime();
        }
        if (dateB) return 1; // b is newer
        if (dateA) return -1; // a is newer
        return 0; // no dates
      })
      .slice(0, 8);
  }, [products]);

  return {
    products: products || [],
    featuredProducts,
    newestProducts,
    loading,
    error,
    toggleFavorite,
    deleteCategory,
    updateCategory,
    addProduct,
    updateProduct,
    deleteProduct,
    duplicateProduct,
  };
}
```
---
### `src/hooks/use-toast.ts`
---
```ts
"use client"

// Inspired by react-hot-toast library
import * as React from "react"

import type {
  ToastActionElement,
  ToastProps,
} from "@/components/ui/toast"

const TOAST_LIMIT = 1
const TOAST_REMOVE_DELAY = 1000

type ToasterToast = ToastProps & {
  id: string
  title?: React.ReactNode
  description?: React.ReactNode
  action?: ToastActionElement
}

const actionTypes = {
  ADD_TOAST: "ADD_TOAST",
  UPDATE_TOAST: "UPDATE_TOAST",
  DISMISS_TOAST: "DISMISS_TOAST",
  REMOVE_TOAST: "REMOVE_TOAST",
} as const

let count = 0

function genId() {
  count = (count + 1) % Number.MAX_SAFE_INTEGER
  return count.toString()
}

type ActionType = typeof actionTypes

type Action =
  | {
      type: ActionType["ADD_TOAST"]
      toast: ToasterToast
    }
  | {
      type: ActionType["UPDATE_TOAST"]
      toast: Partial<ToasterToast>
    }
  | {
      type: ActionType["DISMISS_TOAST"]
      toastId?: ToasterToast["id"]
    }
  | {
      type: ActionType["REMOVE_TOAST"]
      toastId?: ToasterToast["id"]
    }

interface State {
  toasts: ToasterToast[]
}

const toastTimeouts = new Map<string, ReturnType<typeof setTimeout>>()

const addToRemoveQueue = (toastId: string) => {
  if (toastTimeouts.has(toastId)) {
    return
  }

  const timeout = setTimeout(() => {
    toastTimeouts.delete(toastId)
    dispatch({
      type: "REMOVE_TOAST",
      toastId: toastId,
    })
  }, TOAST_REMOVE_DELAY)

  toastTimeouts.set(toastId, timeout)
}

export const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "ADD_TOAST":
      return {
        ...state,
        toasts: [action.toast, ...state.toasts].slice(0, TOAST_LIMIT),
      }

    case "UPDATE_TOAST":
      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === action.toast.id ? { ...t, ...action.toast } : t
        ),
      }

    case "DISMISS_TOAST": {
      const { toastId } = action

      // ! Side effects ! - This could be extracted into a dismissToast() action,
      // but I'll keep it here for simplicity
      if (toastId) {
        addToRemoveQueue(toastId)
      } else {
        state.toasts.forEach((toast) => {
          addToRemoveQueue(toast.id)
        })
      }

      return {
        ...state,
        toasts: state.toasts.map((t) =>
          t.id === toastId || toastId === undefined
            ? {
                ...t,
                open: false,
              }
            : t
        ),
      }
    }
    case "REMOVE_TOAST":
      if (action.toastId === undefined) {
        return {
          ...state,
          toasts: [],
        }
      }
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== action.toastId),
      }
  }
}

const listeners: Array<(state: State) => void> = []

let memoryState: State = { toasts: [] }

function dispatch(action: Action) {
  memoryState = reducer(memoryState, action)
  listeners.forEach((listener) => {
    listener(memoryState)
  })
}

type Toast = Omit<ToasterToast, "id">

function toast({ ...props }: Toast) {
  const id = genId()

  const update = (props: ToasterToast) =>
    dispatch({
      type: "UPDATE_TOAST",
      toast: { ...props, id },
    })
  const dismiss = () => dispatch({ type: "DISMISS_TOAST", toastId: id })

  dispatch({
    type: "ADD_TOAST",
    toast: {
      ...props,
      id,
      open: true,
      onOpenChange: (open) => {
        if (!open) dismiss()
      },
    },
  })

  return {
    id: id,
    dismiss,
    update,
  }
}

function useToast() {
  const [state, setState] = React.useState<State>(memoryState)

  React.useEffect(() => {
    listeners.push(setState)
    return () => {
      const index = listeners.indexOf(setState)
      if (index > -1) {
        listeners.splice(index, 1)
      }
    }
  }, [state])

  return {
    ...state,
    toast,
    dismiss: (toastId?: string) => dispatch({ type: "DISMISS_TOAST", toastId }),
  }
}

export { useToast, toast }
```
---
### `src/lib/placeholder-images.json`
---
```json
{
  "placeholderImages": [
    {
      "id": "product-1",
      "description": "Chocolate Lava Cake",
      "imageUrl": "https://images.unsplash.com/photo-1542826438-c2e283c7a696?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBjYWtlfGVufDB8fHx8MTc2NzE1NzQxNnww&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "chocolate cake"
    },
    {
      "id": "product-2",
      "description": "Strawberry Cheesecake",
      "imageUrl": "https://images.unsplash.com/photo-1565791538833-3134ea4342a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxzdHJhd2JlcnJ5JTIwY2hlZXNlY2FrZXxlbnwwfHx8fDE3NjcxNTc0NTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "strawberry cheesecake"
    },
    {
      "id": "product-3",
      "description": "Grilled Salmon",
      "imageUrl": "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwc2FsbW9ufGVufDB8fHx8MTc2NzE1NzQ4MXww&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "grilled salmon"
    },
    {
      "id": "product-4",
      "description": "Spaghetti Carbonara",
      "imageUrl": "https://images.unsplash.com/photo-1629576405789-285d43a695b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxzcGFnaGV0dGklMjBjYXJib25hcmF8ZW58MHx8fHwxNzY3MTU3NTA2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "spaghetti carbonara"
    },
    {
      "id": "product-5",
      "description": "Tiramisu",
      "imageUrl": "https://images.unsplash.com/photo-1571680322279-a2685b39493f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHx0aXJhbWlzdXxlbnwwfHx8fDE3NjcxNTc1MzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "tiramisu"
    },
    {
      "id": "product-6",
      "description": "Classic Pancakes",
      "imageUrl": "https://images.unsplash.com/photo-1528207776546-365bb710ee93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxwYW5jYWtlc3xlbnwwfHx8fDE3NzAxODAxNjV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "pancakes stack"
    },
    {
      "id": "user-avatar",
      "description": "User Avatar",
      "imageUrl": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxwZXJzb24lMjBwb3J0cmFpdHxlbnwwfHx8fDE3NjU4NjUxMjF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "person portrait"
    }
  ]
}
```
---
### `src/lib/placeholder-images.ts`
---
```ts
import data from './placeholder-images.json';

type ImagePlaceholderData = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

// The JSON file has a root key 'placeholderImages' which is an array
const typedData: { placeholderImages: ImagePlaceholderData[] } = data;

export const PlaceHolderImages: ImagePlaceholderData[] = typedData.placeholderImages;
```

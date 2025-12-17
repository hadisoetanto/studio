'use client';

import { useState, useRef, ChangeEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Camera, Plus } from 'lucide-react';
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
import { useCategories } from '@/hooks/use-categories';
import { useProducts } from '@/hooks/use-products';
import { useToast } from '@/hooks/use-toast';
import { type Product } from '@/lib/types';
import Image from 'next/image';

const capitalizeWords = (str: string) => {
  return str.replace(/\b\w/g, char => char.toUpperCase());
};

export default function NewRecipePage() {
  const router = useRouter();
  const { categories } = useCategories();
  const { addProduct } = useProducts();
  const { toast } = useToast();

  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [instructions, setInstructions] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readDataURL(file);
    }
  };

  const handleSave = () => {
    if (!name || !category || !ingredients || !instructions) {
      toast({
        variant: 'destructive',
        title: 'Form Incomplete',
        description: 'Please fill out all required fields.',
      });
      return;
    }

    const newRecipe: Omit<Product, 'id' | 'featured' | 'price' | 'source' | 'imageHint'> = {
      name,
      category,
      ingredients,
      instructions,
      imageUrl: image || 'https://picsum.photos/seed/default/400/500',
    };

    addProduct(newRecipe);

    toast({
      title: 'Recipe Added',
      description: `${name} has been successfully added.`,
    });

    router.push('/recipes');
  };

  const userCategories = categories.filter(c => c.name !== 'All' && c.name !== 'Uncategorized');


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
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageUpload}
            className="hidden"
            accept="image/*"
          />
          {image ? (
            <Image
              src={image}
              alt="Recipe preview"
              fill
              className="object-cover rounded-xl"
            />
          ) : (
            <div className="text-center text-gray-400">
              <Camera className="h-10 w-10 mx-auto" />
              <p>Add Photo</p>
            </div>
          )}
        </div>

        <Input
          placeholder="Recipe Name"
          value={name}
          onChange={(e) => setName(capitalizeWords(e.target.value))}
          className="bg-white"
        />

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
          <Link href="/categories" passHref>
            <Button variant="outline" size="icon" className="bg-white aspect-square h-10 w-10 flex-shrink-0">
                <Plus className="h-4 w-4" />
            </Button>
          </Link>
        </div>


        <Textarea
          placeholder="Ingredients (e.g., 2 cups flour, 1 cup sugar, ...)"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          className="bg-white min-h-[100px]"
        />

        <Textarea
          placeholder="Step-by-step instructions"
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          className="bg-white min-h-[150px]"
        />
      </div>

      <div className="mt-auto pt-4">
        <Button className="w-full" onClick={handleSave}>
          Save Recipe
        </Button>
      </div>
    </div>
  );
}

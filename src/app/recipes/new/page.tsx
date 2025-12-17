'use client';

import { useState, useRef, ChangeEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ChevronLeft, Camera, Plus, X } from 'lucide-react';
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
import { useCategories } from '@/hooks/use-categories';
import { useProducts } from '@/hooks/use-products';
import { useToast } from '@/hooks/use-toast';
import { type Product } from '@/lib/types';
import Image from 'next/image';
import { Label } from '@/components/ui/label';
import { iconMap, iconList } from '@/lib/icons';
import { useFirestore } from '@/firebase';
import { cn } from '@/lib/utils';
import { doc, collection } from 'firebase/firestore';

const capitalizeWords = (str: string) => {
  if (!str) return '';
  return str.replace(/\b\w/g, char => char.toUpperCase());
};

export default function NewRecipePage() {
  const router = useRouter();
  const firestore = useFirestore();
  const { categories, addCategory: addNewCategoryHook } = useCategories();
  const { addProduct, uploadImage } = useProducts();
  const { toast } = useToast();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [recipeIngredients, setRecipeIngredients] = useState('');
  const [instructions, setInstructions] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isAddCategoryOpen, setIsAddCategoryOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryIcon, setNewCategoryIcon] = useState(iconList[0]);
  const [errors, setErrors] = useState<{ name?: boolean }>({});
  const [isSaving, setIsSaving] = useState(false);
  
  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 1024 * 1024) { // 1MB limit
        toast({
          variant: "destructive",
          title: "File Too Large",
          description: "Image size cannot exceed 1MB.",
        });
        return;
      }
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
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
      const newRecipeData: Omit<Product, 'id' | 'imageUrl'> & { imageUrl?: string } = {
        name: capitalizeWords(name),
        description,
        category: category || 'Uncategorized',
        ingredients: recipeIngredients,
        instructions,
        featured: false,
        source: 'User',
        imageHint: capitalizeWords(name),
      };

      const recipeId = await addProduct(newRecipeData);

      let imageUrl = '';
      if (imageFile) {
        try {
          imageUrl = await uploadImage(imageFile, `recipes/${recipeId}`);
          await updateProduct(recipeId, { imageUrl });
        } catch (uploadError) {
          console.error("Error uploading image:", uploadError);
          toast({
            variant: "destructive",
            title: "Image Upload Failed",
            description: "Could not upload the image. Please try saving again.",
          });
          // Optionally, you might want to delete the recipe document if image upload fails
          // await deleteProduct(recipeId);
          setIsSaving(false);
          return;
        }
      }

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
  
  const { updateProduct } = useProducts();

  const handleRemoveImage = () => {
    setImagePreview(null);
    setImageFile(null);
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  const handleAddCategory = () => {
    const finalNewName = newCategoryName.trim();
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
                className="absolute top-2 right-2 h-8 w-8 rounded-full z-10"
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

        <Input
          placeholder="Recipe Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={cn("bg-white", errors.name && "border-red-500")}
        />

        <Textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="bg-white no-scrollbar"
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
          <Dialog open={isAddCategoryOpen} onOpenChange={setIsAddCategoryOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" size="icon" className="bg-white aspect-square h-10 w-10 flex-shrink-0">
                    <Plus className="h-4 w-4" />
                </Button>
            </DialogTrigger>
            <DialogContent hideCloseButton>
                <DialogHeader className="text-center">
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
                    <Button type="button" variant="outline" onClick={() => setIsAddCategoryOpen(false)} className="mt-2 sm:mt-0">Cancel</Button>
                    <Button type="submit" onClick={handleAddCategory}>Save</Button>
                </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <Textarea
          placeholder="Ingredients (one per line)"
          value={recipeIngredients}
          onChange={(e) => setRecipeIngredients(e.target.value)}
          className="bg-white min-h-[150px] no-scrollbar"
        />


        <Textarea
          placeholder="Step-by-step instructions"
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          className="bg-white min-h-[150px] no-scrollbar"
        />
      </div>

      <div className="mt-auto flex items-center gap-4">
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

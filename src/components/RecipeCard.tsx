import Image from 'next/image';
import Link from 'next/link';
import { type Recipe } from '@/lib/types';
import { Card, CardContent } from "@/components/ui/card"
import { Clock, Star } from 'lucide-react';

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <Link href={`/recipe/${recipe.id}`} className="block group" aria-label={`View recipe: ${recipe.name}`}>
      <Card className="overflow-hidden h-full flex flex-col shadow-md transition-shadow hover:shadow-xl">
        <div className="relative aspect-square w-full">
          <Image
            src={recipe.imageUrl}
            alt={recipe.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={recipe.imageHint}
            sizes="(max-width: 768px) 50vw, 200px"
          />
        </div>
        <CardContent className="p-3 flex-grow flex flex-col justify-between bg-card">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider">{recipe.category}</p>
            <h3 className="font-bold font-headline text-base leading-tight mt-1 group-hover:text-primary transition-colors">{recipe.name}</h3>
          </div>
          <div className="flex justify-between items-center mt-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{recipe.prepTime}</span>
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 fill-primary text-primary" />
              <span className="font-bold text-foreground">{recipe.rating}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

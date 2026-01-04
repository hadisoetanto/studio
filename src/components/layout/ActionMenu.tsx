
'use client';

import Link from 'next/link';
import { Pencil, Trash2, MoreVertical, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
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
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { type Product } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ActionMenuProps {
  product: Product;
  onDelete: (id: string) => void;
  onDuplicate?: (id: string) => void;
  menuButtonClass?: string;
  actionMenuClass?: string;
  direction?: 'horizontal' | 'vertical';
}

export function ActionMenu({ product, onDelete, onDuplicate, menuButtonClass, actionMenuClass, direction = 'horizontal' }: ActionMenuProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={cn("h-8 w-8 rounded-full bg-white/70", menuButtonClass)}
          onClick={(e) => e.stopPropagation()}
        >
          <MoreVertical className="h-4 w-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-1 rounded-full bg-black border-none z-20" onClick={(e) => e.stopPropagation()}>
        <div
          className={cn(
            "flex items-center",
            direction === 'horizontal' ? "flex-row space-x-1" : "flex-col space-y-1",
            actionMenuClass
          )}
        >
          <Link href={`/recipes/${product.id}/edit`} passHref legacyBehavior>
            <Button
              as="a"
              variant="ghost"
              size="icon"
              className="text-white rounded-full h-7 w-7"
              onClick={(e) => e.stopPropagation()}
            >
              <Pencil className="h-4 w-4" />
            </Button>
          </Link>
          
          {onDuplicate && (
            <>
              <Separator orientation={direction === 'horizontal' ? 'vertical' : 'horizontal'} className={cn('bg-gray-500', direction === 'horizontal' ? 'h-4' : 'w-4' )} />
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-white rounded-full h-7 w-7"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will create a duplicate of this recipe.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => onDuplicate(product.id)}>
                      Duplicate
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </>
          )}

          <Separator orientation={direction === 'horizontal' ? 'vertical' : 'horizontal'} className={cn('bg-gray-500', direction === 'horizontal' ? 'h-4' : 'w-4' )} />
          
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="text-red-500 rounded-full h-7 w-7"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent
              className="bg-destructive text-destructive-foreground"
            >
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will permanently delete this recipe.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <Button asChild variant="outline" className="bg-transparent text-white border-0 hover:bg-white/20">
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                </Button>
                <Button asChild className="bg-white text-black hover:bg-white/90">
                  <AlertDialogAction onClick={() => onDelete(product.id)}>
                    Delete
                  </AlertDialogAction>
                </Button>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </PopoverContent>
    </Popover>
  );
}

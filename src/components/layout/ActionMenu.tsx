
'use client';

import Link from 'next/link';
import { Pencil, Trash2, Copy } from 'lucide-react';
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
import { type Product } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ActionMenuProps {
  product: Product;
  onDelete: (id: string) => void;
  onDuplicate?: (id: string) => void;
  actionMenuClass?: string;
  direction?: 'horizontal' | 'vertical';
}

export function ActionMenu({ product, onDelete, onDuplicate, actionMenuClass, direction = 'horizontal' }: ActionMenuProps) {

  const handleDeleteConfirm = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(product.id);
  };

  const handleDuplicateConfirm = (e: React.MouseEvent) => {
    e.stopPropagation();
    if(onDuplicate) {
        onDuplicate(product.id);
    }
  };


  return (
    <div
      className={cn(
        "flex items-center p-1 rounded-full bg-black/80 z-20",
        direction === 'horizontal' ? "flex-row space-x-1" : "flex-col space-y-1",
        actionMenuClass
      )}
      onClick={(e) => e.stopPropagation()}
    >
      <Link href={`/recipes/${product.id}/edit`} passHref legacyBehavior>
        <Button
          as="a"
          variant="ghost"
          size="icon"
          className="text-white rounded-full h-7 w-7 hover:bg-white/20 hover:text-white"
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
                className="text-white rounded-full h-7 w-7 hover:bg-white/20 hover:text-white"
                onClick={(e) => e.stopPropagation()}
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
                <AlertDialogCancel onClick={(e) => e.stopPropagation()}>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDuplicateConfirm}>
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
            className="text-red-500 rounded-full h-7 w-7 hover:bg-red-500/20 hover:text-red-500"
            onClick={(e) => e.stopPropagation()}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete this recipe.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={(e) => e.stopPropagation()}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

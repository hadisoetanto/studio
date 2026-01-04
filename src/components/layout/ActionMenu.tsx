
'use client';

import Link from 'next/link';
import { Pencil, Trash2, Copy, MoreVertical } from 'lucide-react';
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
  direction?: 'horizontal' | 'vertical';
}

export function ActionMenu({ product, onDelete, onDuplicate, direction = 'horizontal' }: ActionMenuProps) {
  
  const handleDeleteConfirm = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(product.id);
  };

  const handleDuplicateConfirm = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onDuplicate) {
      onDuplicate(product.id);
    }
  };
  
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 rounded-full data-[state=open]:bg-black/20"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
        >
          <MoreVertical className="h-4 w-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent 
        className="w-auto p-1 rounded-full bg-black/80 border-none"
        side="bottom"
        align="end"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={cn(
            "flex items-center z-20",
            direction === 'horizontal' ? "flex-row space-x-1" : "flex-col space-y-1"
          )}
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
      </PopoverContent>
    </Popover>
  );
}

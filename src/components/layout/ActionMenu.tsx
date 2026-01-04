
'use client';

import { useState, useEffect, useRef } from 'react';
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
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  const handleMenuToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setMenuOpen(prev => !prev);
  };

  const handleLinkClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setMenuOpen(false);
  };

  if (menuOpen) {
    return (
      <div 
        ref={menuRef}
        className={cn(
          "flex p-1 rounded-full bg-black border-none z-20",
          direction === 'horizontal' ? "flex-row items-center space-x-1" : "flex-col items-center space-y-1",
          actionMenuClass
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <Link href={`/recipes/${product.id}/edit`} passHref legacyBehavior>
          <Button
            variant="ghost"
            size="icon"
            className="text-white rounded-full h-7 w-7"
            onClick={handleLinkClick}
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
              onClick={(e) => e.stopPropagation()}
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
              <AlertDialogCancel className="bg-transparent text-white border-0 hover:bg-white/20">Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={() => onDelete(product.id)} className="bg-white text-black hover:bg-white/90">
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    );
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      className={cn("h-8 w-8 rounded-full bg-white/70", menuButtonClass)}
      onClick={handleMenuToggle}
    >
      <MoreVertical className="h-4 w-4" />
    </Button>
  );
}

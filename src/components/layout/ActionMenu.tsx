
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
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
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
  
  const handleDeleteConfirm = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(product.id);
    setIsDeleteDialogOpen(false);
    setMenuOpen(false);
  }
  
  const handleDeleteRequest = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDeleteDialogOpen(true);
  }

  const handleDuplicateClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onDuplicate) {
      onDuplicate(product.id);
    }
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
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen(false);
            }}
          >
            <Pencil className="h-4 w-4" />
          </Button>
        </Link>
        {onDuplicate && (
          <>
            <Separator orientation={direction === 'horizontal' ? 'vertical' : 'horizontal'} className={cn('bg-gray-500', direction === 'horizontal' ? 'h-4' : 'w-4' )} />
            <Button
              variant="ghost"
              size="icon"
              className="text-white rounded-full h-7 w-7"
              onClick={handleDuplicateClick}
            >
              <Copy className="h-4 w-4" />
            </Button>
          </>
        )}
        <Separator orientation={direction === 'horizontal' ? 'vertical' : 'horizontal'} className={cn('bg-gray-500', direction === 'horizontal' ? 'h-4' : 'w-4' )} />
        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
            <Button
              variant="ghost"
              size="icon"
              className="text-red-500 rounded-full h-7 w-7"
              onClick={handleDeleteRequest}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          {isDeleteDialogOpen && (
          <AlertDialogContent 
              onClick={(e) => e.stopPropagation()} 
              className="bg-destructive text-destructive-foreground"
          >
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete this recipe.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <Button onClick={(e) => { e.stopPropagation(); setIsDeleteDialogOpen(false); }} className="bg-transparent text-white border-0 hover:bg-white/20">Cancel</Button>
              <Button onClick={handleDeleteConfirm} className="bg-white text-black hover:bg-white/90">
                Delete
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
          )}
        </AlertDialog>
      </div>
    );
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      className={cn("h-8 w-8 rounded-full bg-white/70", menuButtonClass)}
      onClick={(e) => {
        e.stopPropagation();
        setMenuOpen(true);
      }}
    >
      <MoreVertical className="h-4 w-4" />
    </Button>
  );
}

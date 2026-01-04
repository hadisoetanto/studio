
'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Pencil, Trash2, MoreVertical } from 'lucide-react';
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

interface ActionMenuProps {
  product: Product;
  onDelete: (id: string) => void;
  menuButtonClass?: string;
  actionMenuClass?: string;
}

export function ActionMenu({ product, onDelete, menuButtonClass, actionMenuClass }: ActionMenuProps) {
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
  
  if (menuOpen) {
    return (
      <div 
        ref={menuRef}
        className={actionMenuClass || "flex items-center space-x-1 p-1 rounded-full bg-black border-none"}
        onClick={(e) => e.stopPropagation()}
      >
        <Link href={`/recipes/${product.id}/edit`} passHref legacyBehavior>
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:bg-gray-700 hover:text-white rounded-full h-7 w-7"
            onClick={() => setMenuOpen(false)}
          >
            <Pencil className="h-4 w-4" />
          </Button>
        </Link>
        <Separator orientation="vertical" className="h-4 bg-gray-500" />
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="text-red-400 hover:bg-destructive/80 hover:text-red-400 rounded-full h-7 w-7"
              onClick={(e) => e.stopPropagation()}
            >
              <Trash2 className="h-4 w-4" fill="currentColor" stroke="black"/>
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent variant="destructive">
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete this recipe.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={(e) => { e.stopPropagation(); setMenuOpen(false); }}>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(product.id);
                  setMenuOpen(false);
                }}
              >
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
      className={menuButtonClass || "h-8 w-8 rounded-full bg-white/70 hover:bg-white"}
      onClick={(e) => {
        e.stopPropagation();
        setMenuOpen(true);
      }}
    >
      <MoreVertical className="h-4 w-4" />
    </Button>
  );
}

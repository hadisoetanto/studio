
'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Pencil, Trash2, Copy, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";
import { type Product } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ActionMenuProps {
  product: Product;
  onDelete: (id: string) => void;
  onDuplicate?: (id: string) => void;
  direction?: 'horizontal' | 'vertical';
}

export function ActionMenu({ product, onDelete, onDuplicate, direction = 'horizontal' }: ActionMenuProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const handleDeleteConfirm = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(product.id);
    setIsMenuOpen(false);
  };

  const handleDuplicateConfirm = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onDuplicate) {
      onDuplicate(product.id);
    }
    setIsMenuOpen(false);
  };
  
  const handleTriggerClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMenuOpen(prev => !prev);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div ref={menuRef} className="flex items-center space-x-1 bg-black/80 rounded-full p-1 z-20" onClick={(e) => e.stopPropagation()}>
        {!isMenuOpen ? (
            <Button
                variant="ghost"
                size="icon"
                className="text-white rounded-full h-7 w-7 hover:bg-white/20 hover:text-white"
                onClick={handleTriggerClick}
            >
                <MoreVertical className="h-4 w-4" />
            </Button>
        ) : (
            <>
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
                    <AlertDialogContent onClick={(e) => e.stopPropagation()}>
                        <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will create a duplicate of this recipe.
                        </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                        <AlertDialogCancel onClick={(e) => { e.stopPropagation(); setIsMenuOpen(false); }}>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleDuplicateConfirm}>
                            Duplicate
                        </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                    </AlertDialog>
                )}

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
                    <AlertDialogContent onClick={(e) => e.stopPropagation()}>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                        This will permanently delete this recipe.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel onClick={(e) => { e.stopPropagation(); setIsMenuOpen(false); }}>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleDeleteConfirm}>
                        Delete
                        </AlertDialogAction>
                    </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </>
        )}
    </div>
  );
}

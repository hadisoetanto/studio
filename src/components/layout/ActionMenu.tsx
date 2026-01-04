
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Pencil, Trash2, Copy, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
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
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

interface ActionMenuProps {
  product: Product;
  onDelete: (id: string) => void;
  onDuplicate?: (id: string) => void;
}

export function ActionMenu({ product, onDelete, onDuplicate }: ActionMenuProps) {
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  const handleDeleteConfirm = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(product.id);
    setIsPopoverOpen(false);
  };

  const handleDuplicateConfirm = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onDuplicate) {
      onDuplicate(product.id);
    }
    setIsPopoverOpen(false);
  };
  
  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPopoverOpen(false);
  }

  return (
    <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="text-black rounded-full h-8 w-8 bg-transparent hover:bg-black/20 hover:text-white"
          onClick={(e) => {
            e.stopPropagation();
            setIsPopoverOpen(true);
          }}
        >
          <MoreVertical className="h-4 w-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        side="left"
        sideOffset={-8}
        className="w-auto bg-black border-none rounded-full p-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center">
            <Link href={`/recipes/${product.id}/edit`} passHref legacyBehavior>
                <Button
                as="a"
                variant="ghost"
                size="icon"
                className="text-white rounded-full h-8 w-8 hover:bg-white/20"
                onClick={handleEditClick}
                >
                <Pencil className="h-4 w-4" />
                </Button>
            </Link>

            {onDuplicate && (
                <>
                <div className="w-px h-5 bg-white/20" />
                <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button
                    variant="ghost"
                    size="icon"
                    className="text-white rounded-full h-8 w-8 hover:bg-white/20"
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
                    <AlertDialogCancel onClick={(e) => { e.stopPropagation(); }}>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDuplicateConfirm}>
                        Duplicate
                    </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
                </AlertDialog>
                </>
            )}

            <div className="w-px h-5 bg-white/20" />
            <AlertDialog>
                <AlertDialogTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className="text-red-500 rounded-full h-8 w-8 hover:bg-red-500/30 hover:text-white"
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
                    <AlertDialogCancel onClick={(e) => { e.stopPropagation(); }}>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                        onClick={handleDeleteConfirm}
                        className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    >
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

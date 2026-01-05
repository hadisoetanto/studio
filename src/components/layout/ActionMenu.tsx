
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Pencil, Trash2, Copy, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AlertDialog, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { type Product } from '@/lib/types';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

interface ActionMenuProps {
  product: Product;
  onDelete: (id: string) => void;
  onDuplicate?: (id: string) => void;
  direction?: 'horizontal' | 'vertical' | 'vertical-down';
}

export function ActionMenu({ product, onDelete, onDuplicate, direction = 'horizontal' }: ActionMenuProps) {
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

  const isVertical = direction === 'vertical' || direction === 'vertical-down';

  return (
    <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="text-black rounded-full h-8 w-8"
          onClick={(e) => {
            e.stopPropagation();
          }}
        >
          <MoreVertical className="h-4 w-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        side={direction === 'vertical-down' ? 'bottom' : (isVertical ? 'left' : 'top')}
        align={direction === 'vertical-down' ? 'end' : (isVertical ? 'center' : 'end')}
        sideOffset={direction === 'vertical-down' ? -28 : -28}
        alignOffset={direction === 'vertical-down' ? 0 : (isVertical ? 0 : 4)}
        className={cn(
          "w-auto bg-black border-none p-0 rounded-sm",
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={cn(
          "flex items-center",
          isVertical && 'flex-col'
        )}>
            <Link href={`/recipes/${product.id}/edit`} passHref legacyBehavior>
                <Button
                  as="a"
                  variant="ghost"
                  size="icon"
                  className="text-white h-8 w-8"
                  onClick={handleEditClick}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
            </Link>
            
            <div className={cn("bg-white/20", isVertical ? 'h-px w-full' : 'w-px h-5')} />

            {onDuplicate && (
                <>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                      <Button
                      variant="ghost"
                      size="icon"
                      className="text-white h-8 w-8"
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
                      <Button variant="outline" onClick={(e) => { e.stopPropagation(); setIsPopoverOpen(false); const trigger = e.currentTarget.closest('[data-radix-collection-item]')?.parentElement?.previousElementSibling; if(trigger instanceof HTMLElement) trigger.click()  }}>Cancel</Button>
                      <Button onClick={handleDuplicateConfirm}>
                          Duplicate
                      </Button>
                      </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
                <div className={cn("bg-white/20", isVertical ? 'h-px w-full' : 'w-px h-5')} />
                </>
            )}

            <AlertDialog>
                <AlertDialogTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className="text-red-500 h-8 w-8"
                    onClick={(e) => e.stopPropagation()}
                >
                    <Trash2 className="h-4 w-4" />
                </Button>
                </AlertDialogTrigger>
                <AlertDialogContent className="bg-destructive text-destructive-foreground" onClick={(e) => e.stopPropagation()}>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                    This will permanently delete this recipe.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <Button onClick={(e) => { e.stopPropagation(); setIsPopoverOpen(false); const trigger = e.currentTarget.closest('[data-radix-collection-item]')?.parentElement?.previousElementSibling; if(trigger instanceof HTMLElement) trigger.click()  }} className="bg-transparent text-white border-0 hover:bg-white/20">Cancel</Button>
                    <Button onClick={handleDeleteConfirm} className="bg-white text-black hover:bg-white/90">
                        Delete
                    </Button>
                </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
      </PopoverContent>
    </Popover>
  );
}

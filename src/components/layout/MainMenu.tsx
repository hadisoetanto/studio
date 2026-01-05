
'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  LayoutGrid,
  ChefHat,
  Carrot,
  ChevronRight,
} from 'lucide-react';
import { DropdownMenuItem, DropdownMenuSeparator } from '../ui/dropdown-menu';
import { cn } from '@/lib/utils';

export function MainMenu() {

  const mainMenuItems = [
    { href: '/categories', icon: LayoutGrid, label: 'Categories' },
    { href: '/recipes', icon: ChefHat, label: 'Recipes' },
    { href: '/ingredients', icon: Carrot, label: 'Ingredients' },
  ];

  return (
    <div className="p-1">
      <nav>
        <ul className="space-y-1">
          {mainMenuItems.map((item, index) => (
            <li key={index}>
              <DropdownMenuItem asChild className="focus:bg-transparent focus:text-white">
                <Link href={item.href} passHref>
                  <Button
                    variant="ghost"
                    className="w-full justify-between text-base h-11 px-3 text-white hover:bg-transparent"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </Link>
              </DropdownMenuItem>
            </li>
          ))}
        </ul>
      </nav>
      <DropdownMenuSeparator className="bg-white/20 my-2" />
      <DropdownMenuItem disabled className="px-5 text-xs text-white opacity-100 focus:bg-transparent cursor-default hover:bg-transparent">
        v1.01.2026
      </DropdownMenuItem>
    </div>
  );
}

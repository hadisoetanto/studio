
'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  LayoutGrid,
  ChefHat,
  Carrot,
  AlarmClock,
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

  const timerItem = { href: '/timer', icon: AlarmClock, label: 'Timer' };
  
  return (
    <div className="p-1">
      <nav>
        <ul className="space-y-1">
          {mainMenuItems.map((item, index) => (
            <li key={index}>
              <DropdownMenuItem asChild>
                <Link href={item.href} passHref>
                  <Button
                    variant="ghost"
                    className="w-full justify-between text-base h-11 px-3"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </Link>
              </DropdownMenuItem>
            </li>
          ))}
          <DropdownMenuSeparator className="bg-gray-200"/>
          <li>
            <DropdownMenuItem asChild>
              <Link href={timerItem.href} passHref>
                <Button
                  variant="ghost"
                  className="w-full justify-between text-base h-11 px-3"
                >
                  <span>{timerItem.label}</span>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
            </DropdownMenuItem>
          </li>
        </ul>
      </nav>
    </div>
  );
}

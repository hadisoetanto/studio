
'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  LayoutGrid,
  ChefHat,
  Carrot,
  Clock,
} from 'lucide-react';
import { DropdownMenuItem, DropdownMenuSeparator } from '../ui/dropdown-menu';

export function MainMenu() {

  const mainMenuItems = [
    { href: '/categories', icon: LayoutGrid, label: 'Categories' },
    { href: '/recipes', icon: ChefHat, label: 'Recipes' },
    { href: '/ingredients', icon: Carrot, label: 'Ingredients' },
  ];

  const timerItem = { href: '#', icon: Clock, label: 'Timer', disabled: true };
  
  return (
    <div className="p-1">
      <nav>
        <ul className="space-y-1">
          {mainMenuItems.map((item, index) => (
            <li key={index}>
              <DropdownMenuItem asChild disabled={item.disabled}>
                <Link href={item.href} passHref className={item.disabled ? 'pointer-events-none' : ''}>
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-base h-11 px-3"
                    disabled={item.disabled}
                  >
                    <item.icon className="h-5 w-5 mr-3 text-gray-500" />
                    {item.label}
                  </Button>
                </Link>
              </DropdownMenuItem>
            </li>
          ))}
          <DropdownMenuSeparator />
          <li>
            <DropdownMenuItem asChild disabled={timerItem.disabled}>
              <Link href={timerItem.href} passHref className={timerItem.disabled ? 'pointer-events-none' : ''}>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-base h-11 px-3"
                  disabled={timerItem.disabled}
                >
                  <timerItem.icon className="h-5 w-5 mr-3 text-gray-500" />
                  {timerItem.label}
                </Button>
              </Link>
            </DropdownMenuItem>
          </li>
        </ul>
      </nav>
    </div>
  );
}

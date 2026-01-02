'use client';

import React from 'react';
import Link from 'next/link';
import { signOut } from 'firebase/auth';
import { useAuth } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  User,
  LayoutGrid,
  ChefHat,
  Carrot,
  Settings,
  LogOut,
} from 'lucide-react';
import { DropdownMenuItem } from '../ui/dropdown-menu';

export function MainMenu() {
  const auth = useAuth();

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const primaryMenuItems = [
    { href: '#', icon: User, label: 'My Profile' },
  ];

  const mainMenuItems = [
    { href: '/categories', icon: LayoutGrid, label: 'Categories' },
    { href: '/recipes', icon: ChefHat, label: 'Recipes' },
    { href: '/ingredients', icon: Carrot, label: 'Ingredients' },
  ];
  
  const secondaryMenuItems = [
    { href: '#', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="p-1">
      <nav>
        <ul className="space-y-1">
          {primaryMenuItems.map((item, index) => (
            <li key={index}>
              <Link href={item.href} passHref>
                <DropdownMenuItem asChild>
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-base h-11 px-3"
                  >
                    <item.icon className="h-5 w-5 mr-3 text-gray-500" />
                    {item.label}
                  </Button>
                </DropdownMenuItem>
              </Link>
            </li>
          ))}
        </ul>
        <Separator className="my-2" />
        <ul className="space-y-1">
          {mainMenuItems.map((item, index) => (
            <li key={index}>
              <Link href={item.href} passHref>
                <DropdownMenuItem asChild>
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-base h-11 px-3"
                  >
                    <item.icon className="h-5 w-5 mr-3 text-gray-500" />
                    {item.label}
                  </Button>
                </DropdownMenuItem>
              </Link>
            </li>
          ))}
        </ul>
        <Separator className="my-2" />
        <ul className="space-y-1">
          {secondaryMenuItems.map((item, index) => (
            <li key={index}>
              <Link href={item.href} passHref>
                <DropdownMenuItem asChild>
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-base h-11 px-3"
                  >
                    <item.icon className="h-5 w-5 mr-3 text-gray-500" />
                    {item.label}
                  </Button>
                </DropdownMenuItem>
              </Link>
            </li>
          ))}
          <DropdownMenuItem asChild>
              <Button
                  variant="ghost"
                  className="w-full justify-start text-base h-11 px-3"
                  onClick={handleLogout}
              >
                  <LogOut className="h-5 w-5 mr-3 text-gray-500" />
                  Log Out
              </Button>
          </DropdownMenuItem>
        </ul>
      </nav>
    </div>
  );
}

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
import { DropdownMenuItem, DropdownMenuLabel } from '../ui/dropdown-menu';

export function MainMenu() {
  const auth = useAuth();

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const menuItems = [
    { href: '#', icon: User, label: 'My Profile' },
    { href: '/categories', icon: LayoutGrid, label: 'Categories' },
    { href: '/recipes', icon: ChefHat, label: 'Recipes' },
    { href: '/ingredients', icon: Carrot, label: 'Ingredients' },
    { href: '#', icon: Settings, label: 'Account settings' },
  ];

  return (
    <div className="p-1">
      <DropdownMenuLabel className="px-3">My Account</DropdownMenuLabel>
      <nav>
        <ul className="space-y-1">
          {menuItems.map((item, index) => (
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
      </nav>
    </div>
  );
}

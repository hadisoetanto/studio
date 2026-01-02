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
import { SheetClose } from '../ui/sheet';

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
    { href: '#', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="p-4 pt-6 bg-background">
      <div className="flex justify-center mb-4">
        <div className="w-10 h-1.5 bg-gray-300 rounded-full" />
      </div>
      <nav>
        <ul className="space-y-1">
          {menuItems.map((item, index) => (
            <li key={index}>
                <SheetClose asChild>
                    <Link href={item.href} passHref>
                        <Button
                            variant="ghost"
                            className="w-full justify-start text-base h-12 px-3"
                        >
                            <item.icon className="h-5 w-5 mr-3 text-gray-500" />
                            {item.label}
                        </Button>
                    </Link>
                </SheetClose>
            </li>
          ))}
        </ul>
        <Separator className="my-2" />
        <SheetClose asChild>
            <Button
                variant="ghost"
                className="w-full justify-start text-base h-12 px-3"
                onClick={handleLogout}
            >
                <LogOut className="h-5 w-5 mr-3 text-gray-500" />
                Log Out
            </Button>
        </SheetClose>
      </nav>
    </div>
  );
}

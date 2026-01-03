'use client';

import React from 'react';
import Link from 'next/link';
import { signOut } from 'firebase/auth';
import { useAuth, useUser } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  User,
  LayoutGrid,
  ChefHat,
  Carrot,
  Settings,
  LogOut,
  LogIn,
  Compass,
} from 'lucide-react';
import { DropdownMenuItem } from '../ui/dropdown-menu';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';

export function MainMenu() {
  const auth = useAuth();
  const { user } = useUser();

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const handleLogin = () => {
    initiateAnonymousSignIn(auth);
  };

  const mainMenuItems = [
    { href: '/categories', icon: LayoutGrid, label: 'Categories', requiresAuth: true },
    { href: '/recipes', icon: ChefHat, label: 'Recipes', requiresAuth: false },
    { href: '/ingredients', icon: Carrot, label: 'Ingredients', requiresAuth: true },
    { href: '/explorer', icon: Compass, label: 'Explorer', requiresAuth: true },
  ];
  
  const secondaryMenuItems = [
    { href: '#', icon: User, label: 'My Profile' },
    { href: '#', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="p-1">
      <nav>
        <ul className="space-y-1">
          {mainMenuItems.map((item, index) => (
            <li key={index}>
              <Link href={item.href} passHref>
                <DropdownMenuItem asChild>
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-base h-11 px-3"
                    disabled={item.requiresAuth && !user}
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
                    disabled={!user}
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
          <DropdownMenuItem asChild>
            {user ? (
              <Button
                variant="ghost"
                className="w-full justify-start text-base h-11 px-3"
                onClick={handleLogout}
              >
                <LogOut className="h-5 w-5 mr-3 text-gray-500" />
                Log Out
              </Button>
            ) : (
              <Button
                variant="ghost"
                className="w-full justify-start text-base h-11 px-3"
                onClick={handleLogin}
              >
                <LogIn className="h-5 w-5 mr-3 text-gray-500" />
                Log In
              </Button>
            )}
          </DropdownMenuItem>
        </ul>
      </nav>
    </div>
  );
}

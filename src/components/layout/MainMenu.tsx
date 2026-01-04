'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  User,
  LayoutGrid,
  ChefHat,
  Carrot,
  Settings,
  LogOut,
  LogIn
} from 'lucide-react';
import { DropdownMenuItem, DropdownMenuLabel } from '../ui/dropdown-menu';
import { useUser } from '@/firebase/auth/use-user';
import { useAuth } from '@/firebase';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';

export function MainMenu() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();

  const mainMenuItems = [
    { href: '/categories', icon: LayoutGrid, label: 'Categories' },
    { href: '/recipes', icon: ChefHat, label: 'Recipes' },
    { href: '/ingredients', icon: Carrot, label: 'Ingredients' },
  ];
  
  const secondaryMenuItems = [
    { href: '#', icon: User, label: 'My Profile', disabled: true },
    { href: '#', icon: Settings, label: 'Settings', disabled: true },
  ];
  
  const handleLogout = async () => {
    if (auth) {
      await signOut(auth);
      router.push('/');
    }
  };

  const handleLogin = () => {
    // For now, we just reload to trigger the anonymous sign-in flow.
    // In a real app, you might route to a /login page.
    window.location.reload();
  };
  
  if (isUserLoading) {
    return null; // Or a loading indicator
  }

  return (
    <div className="p-1">
      {user && <DropdownMenuLabel className="font-normal">Signed in as<br/><span className="font-semibold truncate block">{user.email || 'Anonymous User'}</span></DropdownMenuLabel>}
      {user && <Separator className="my-1" />}
      <nav>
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
                    disabled={!user || item.disabled}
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
        {user ? (
          <DropdownMenuItem asChild>
             <Button
                variant="ghost"
                className="w-full justify-start text-base h-11 px-3 text-destructive"
                onClick={handleLogout}
              >
                <LogOut className="h-5 w-5 mr-3" />
                Logout
              </Button>
          </DropdownMenuItem>
        ) : (
          <DropdownMenuItem asChild>
            <Button
              variant="ghost"
              className="w-full justify-start text-base h-11 px-3"
              onClick={handleLogin}
            >
              <LogIn className="h-5 w-5 mr-3" />
              Login
            </Button>
        </DropdownMenuItem>
        )}
      </nav>
    </div>
  );
}

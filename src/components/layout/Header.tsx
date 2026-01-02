'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronLeft, Plus, Search, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { MainMenu } from './MainMenu';
import { useUser } from '@/firebase';

interface HeaderProps {
  title?: string;
  rightAction?: React.ReactNode;
  rightActionHref?: string;
}

export function Header({ title, rightAction, rightActionHref }: HeaderProps) {
  const pathname = usePathname();
  const [isAnimating, setIsAnimating] = useState(false);
  const [showBackButton, setShowBackButton] = useState(pathname !== '/');
  const { user } = useUser();

  const userName = user?.isAnonymous ? 'Guest' : user?.displayName?.split(' ')[0] || 'Guest';

  useEffect(() => {
    if (pathname !== '/') {
      setShowBackButton(true);
    } else {
      setIsAnimating(true);
      setTimeout(() => {
        setShowBackButton(false);
        setIsAnimating(false);
      }, 300);
    }
  }, [pathname]);

  const renderRightAction = () => {
    if (rightAction) {
      return rightAction;
    }
    if (rightActionHref) {
      return (
        <Link href={rightActionHref} passHref>
          <Button variant="ghost" size="icon">
            <Plus className="h-6 w-6" />
          </Button>
        </Link>
      );
    }
    return (
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="rounded-full h-10 w-10 bg-white shadow-sm ring-4 ring-white">
          <Search className="h-4 w-4 text-gray-500" />
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full h-10 w-10">
              <Avatar className="h-10 w-10 ring-4 ring-white bg-gray-200 flex items-center justify-center">
                  <User className="h-6 w-6 text-gray-500" />
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            <MainMenu />
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    );
  };
  
  const renderGreeting = () => {
    if (pathname !== '/' || title) return null;
    return (
      <div className="text-left flex-1">
        <p className="text-base text-foreground/80">Hi, {userName}</p>
      </div>
    );
  }

  return (
    <header className="flex items-start justify-between">
      <div className="flex items-center flex-1">
        {showBackButton ? (
           <div className="relative h-10 w-10">
            <Link href="/" passHref>
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  'absolute inset-0',
                  'animate-fade-in-rotate'
                )}
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>
            </Link>
          </div>
        ) : (
            !title && <div className="h-10"></div>
        )}
        <div className="flex-1">
            {title && (
                <h1 className="font-serif text-2xl font-bold">{title}</h1>
            )}
            {renderGreeting()}
        </div>
      </div>

      {renderRightAction()}
    </header>
  );
}

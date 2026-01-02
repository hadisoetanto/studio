'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronLeft, Plus, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MainMenu } from './MainMenu';

const userAvatar = PlaceHolderImages.find((img) => img.id === 'user-avatar');

interface HeaderProps {
  title?: string;
  rightAction?: React.ReactNode;
  rightActionHref?: string;
}

export function Header({ title, rightAction, rightActionHref }: HeaderProps) {
  const pathname = usePathname();
  const [isAnimating, setIsAnimating] = useState(false);
  const [showBackButton, setShowBackButton] = useState(pathname !== '/');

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
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="rounded-full h-10 w-10 bg-white shadow-sm ring-4 ring-white">
          <Search className="h-5 w-5 text-gray-500" />
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full h-10 w-10">
              <Avatar className="ring-4 ring-white">
                <AvatarImage src={userAvatar?.imageUrl} alt="User" />
                <AvatarFallback>U</AvatarFallback>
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

  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center space-x-4">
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
            <div></div>
        )}
        {title && (
            <h1 className="font-serif text-2xl font-bold">{title}</h1>
        )}
      </div>

      {renderRightAction()}
    </header>
  );
}

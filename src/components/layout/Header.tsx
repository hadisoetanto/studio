'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronLeft, Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useUser } from '@/firebase';

const userAvatar = PlaceHolderImages.find((img) => img.id === 'user-avatar');

interface HeaderProps {
  title?: string;
  rightAction?: React.ReactNode;
  rightActionHref?: string;
}

export function Header({ title, rightAction, rightActionHref }: HeaderProps) {
  const pathname = usePathname();
  const { user } = useUser();
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showBackButton, setShowBackButton] = useState(pathname !== '/');

  useEffect(() => {
    if (pathname !== '/') {
      setShowBackButton(true);
    } else {
      // This logic helps in cleaning up the back button before showing the avatar again
      // Although animations are removed from avatar, this state management is still useful.
      setIsAnimating(true);
      setTimeout(() => {
        setShowBackButton(false);
        setIsAnimating(false);
      }, 300); // Duration of the back button animation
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
    // Default right action for home page
    return (
      <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="bg-white rounded-full shadow-sm relative h-9 w-9"
          >
            <Plus
              className={cn(
                'h-5 w-5 transition-all duration-300',
                isPopoverOpen
                  ? 'text-black [transform:rotate(133deg)]'
                  : 'text-gray-500'
              )}
              strokeWidth={isPopoverOpen ? 3 : 2}
            />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align="end"
          className="w-40 p-0 bg-black text-white border-black flex flex-col rounded-lg"
        >
          <Link href="/categories" passHref>
            <Button
              variant="ghost"
              className="justify-start text-white font-bold w-full rounded-none px-4 py-3 text-base my-0 hover:bg-gray-700"
            >
              Categories
            </Button>
          </Link>
          <Separator className="bg-gray-700 my-0" />
          <Link href="/recipes" passHref>
            <Button
              variant="ghost"
              className="justify-start text-white font-bold w-full rounded-none px-4 py-3 text-base my-0 hover:bg-gray-700"
            >
              Recipes
            </Button>
          </Link>
          <Separator className="bg-gray-700 my-0" />
          <Link href="/ingredients" passHref>
            <Button
              variant="ghost"
              className="justify-start text-white font-bold w-full rounded-none px-4 py-3 text-base my-0 hover:bg-gray-700"
            >
              Ingredients
            </Button>
          </Link>
        </PopoverContent>
      </Popover>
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
            <div className={'flex items-center gap-2'}>
              <Avatar>
                <AvatarImage src={userAvatar?.imageUrl} alt="User" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
              <p className='text-sm text-gray-500'>Hello, <span className='font-bold text-base text-foreground'>{user?.displayName || 'User'}</span></p>
            </div>
        )}
        {title && (
            <h1 className="font-serif text-2xl font-bold">{title}</h1>
        )}
      </div>

      {renderRightAction()}
    </header>
  );
}

'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronLeft, Plus, Search, User, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { MainMenu } from './MainMenu';
import { Input } from '@/components/ui/input';
import { useUser } from '@/firebase/auth/use-user';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';
import { useAuth } from '@/firebase';

interface HeaderProps {
  title?: string;
  rightAction?: React.ReactNode;
  rightActionHref?: string;
  onSearch?: (query: string) => void;
  showSearch?: boolean;
}

export function Header({ title, rightAction, rightActionHref, onSearch, showSearch = true }: HeaderProps) {
  const pathname = usePathname();
  const [isAnimating, setIsAnimating] = useState(false);
  const [showBackButton, setShowBackButton] = useState(pathname !== '/');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const { user, isUserLoading } = useUser();
  const [isClient, setIsClient] = useState(false);
  const auth = useAuth();
  const wasUserLoading = useRef(isUserLoading);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (wasUserLoading.current && !isUserLoading && !user && auth) {
      initiateAnonymousSignIn(auth);
    }
    wasUserLoading.current = isUserLoading;
  }, [isUserLoading, user, auth]);


  const userName = user?.displayName || user?.email || 'Guest';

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

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    if(onSearch) {
      onSearch(e.target.value);
    }
  };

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
      <div className="flex items-center space-x-2">
        {showSearch && (
          <div className={cn("flex items-center transition-all duration-300", isSearchOpen ? 'w-48' : 'w-10')}>
            {!isSearchOpen ? (
              <Button variant="ghost" size="icon" className="h-10 w-10" onClick={() => setIsSearchOpen(true)}>
                  <Search className="h-5 w-5" />
              </Button>
            ) : (
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input 
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  className="w-full h-10 bg-white rounded-full pl-9 pr-8"
                />
                <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full" onClick={() => {
                    setIsSearchOpen(false);
                    setSearchQuery('');
                    if (onSearch) onSearch('');
                }}>
                    <X className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        )}
        <div className={cn('transition-opacity duration-300', isSearchOpen ? 'opacity-0 w-0' : 'opacity-100 w-auto')}>
          {isClient && (
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full h-10 w-10">
                    <Avatar className="h-10 w-10 ring-4 ring-white">
                        {user?.photoURL ? <AvatarImage src={user.photoURL} alt={userName}/> : null}
                        <AvatarFallback>
                            <User className="h-6 w-6 text-gray-500" />
                        </AvatarFallback>
                    </Avatar>
                </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-52">
                <MainMenu />
                </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
    );
  };
  
  const renderGreeting = () => {
    if (title) return null;
    return (
        <p className="text-base text-foreground/80">Hi, {userName}</p>
    );
  }

  return (
    <header className="flex items-center justify-between min-h-[40px]">
      <div className="flex items-center flex-1">
        <div className='relative flex items-center'>
            {showBackButton && (
                <div className="relative h-10 w-10">
                    <Link href="/" passHref>
                    <Button
                        variant="ghost"
                        size="icon"
                        className={cn(
                        'absolute inset-0',
                        isAnimating ? 'animate-fade-out' : 'animate-fade-in-rotate'
                        )}
                    >
                        <ChevronLeft className="h-6 w-6" />
                    </Button>
                    </Link>
                </div>
            )}
        </div>
        <div className="flex-1">
            {title ? (
                <h1 className="font-serif text-2xl font-bold">{title}</h1>
            ): renderGreeting()}
        </div>
      </div>

      {renderRightAction()}
    </header>
  );
}

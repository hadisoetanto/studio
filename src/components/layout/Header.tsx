
'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronLeft, Plus, Search, PersonStanding, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { MainMenu } from './MainMenu';
import { Input } from '@/components/ui/input';
import { useHydrated } from '@/hooks/use-hydrated';
import { format } from 'date-fns';

interface HeaderProps {
  title?: string;
  rightAction?: React.ReactNode;
  rightActionHref?: string;
  onSearch?: (query: string) => void;
  showSearch?: boolean;
}

export function Header({ title, rightAction, rightActionHref, onSearch, showSearch = true }: HeaderProps) {
  const pathname = usePathname();
  const isHydrated = useHydrated();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    // Set the date only on the client side to prevent hydration errors
    setCurrentDate(format(new Date(), 'eee, d MMM yyyy'));
  }, []);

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
            <DropdownMenu open={isMenuOpen} onOpenChange={setIsMenuOpen}>
                <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full h-10 w-10">
                    <Avatar className="h-10 w-10 ring-4 ring-white">
                        <AvatarFallback>
                            <PersonStanding className="h-6 w-6 text-gray-500" />
                        </AvatarFallback>
                    </Avatar>
                </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-52">
                <MainMenu />
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
      </div>
    );
  };
  
  const renderGreeting = () => {
    if (title) return null;
    
    const day = currentDate ? currentDate.split(',')[0] : '';
    const restOfDate = currentDate ? currentDate.substring(currentDate.indexOf(',')) : '';

    return (
      <span className="text-base text-foreground/80">
        {currentDate ? (
          <>
            <span className="font-bold">{day}</span>
            <span>{restOfDate}</span>
          </>
        ) : (
          `\u00A0`
        )}
      </span>
    );
  }

  const showBackButton = isHydrated && pathname !== '/';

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
                        className="absolute inset-0"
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

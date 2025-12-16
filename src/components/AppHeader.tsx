"use client";

import { Search, User, Cloud, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useToast } from '@/hooks/use-toast';

export default function AppHeader() {
  const { toast } = useToast();

  const handleSync = () => {
    toast({
      title: "Syncing...",
      description: "Backing up your recipes to the cloud. (This is a demo feature)",
    });
  };

  const handleSearch = () => {
     toast({
      title: "Search",
      description: "Search functionality is not yet implemented.",
    });
  }

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between flex-shrink-0 p-4 bg-card/80 backdrop-blur-sm border-b">
      <h1 className="text-3xl font-bold font-headline text-primary">ChefSync</h1>
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon" onClick={handleSearch}>
          <Search className="h-5 w-5" />
          <span className="sr-only">Search</span>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
              <span className="sr-only">User Account</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleSync}>
              <Cloud className="mr-2 h-4 w-4" />
              <span>Sync to Google Drive</span>
            </DropdownMenuItem>
            <DropdownMenuItem disabled>
              <LogOut className="mr-2 h-4 w-4" />
              <span>Log Out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

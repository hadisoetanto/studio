'use client';

import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { categoryIcons } from '@/lib/categories';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function CategoriesPage() {
  return (
    <div className="flex flex-col min-h-screen p-6 space-y-8">
      <header className="flex items-center justify-between">
        <Link href="/" passHref>
          <Button variant="ghost" size="icon">
            <ChevronLeft className="h-6 w-6" />
          </Button>
        </Link>
        <h1 className="font-serif text-2xl font-bold">Categories</h1>
        <div className="w-10"></div>
      </header>

      <div className="grid grid-cols-2 gap-4">
        {categoryIcons.map(({ name, icon: Icon }) => (
          <Card key={name} className="p-4 flex flex-col items-center justify-center aspect-square">
            <Icon className="h-10 w-10 text-primary mb-2" />
            <span className="text-sm font-medium">{name}</span>
          </Card>
        ))}
      </div>
    </div>
  );
}

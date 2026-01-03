
'use client';

import React, { useEffect, useMemo } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';
import { useProducts } from '@/hooks/use-products';
import { useToast } from '@/hooks/use-toast';
import { Header } from '@/components/layout/Header';
import { Loader } from '@/components/ui/loader';
import { Card } from '@/components/ui/card';
import { Camera } from 'lucide-react';
import Link from 'next/link';

export default function ExplorerPage() {
  const { user, isUserLoading } = useUser();
  const { products, loading: productsLoading } = useProducts();
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (!isUserLoading && !user) {
      toast({
        variant: 'destructive',
        title: 'Access Denied',
        description: 'You must be logged in to view the explorer.',
      });
      router.push('/');
    }
  }, [user, isUserLoading, router, toast]);

  const imageProducts = useMemo(() => {
    return products.filter(p => p.imageUrl);
  }, [products]);

  if (isUserLoading || productsLoading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader />
      </div>
    );
  }

  return (
    <div data-page="explorer">
      <div className="flex flex-col min-h-screen p-6 space-y-8 bg-gray-50">
        <Header title="Explorer" showSearch={false} />

        {imageProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center flex-grow text-center text-gray-500">
            <Camera className="w-16 h-16 mb-4" />
            <h2 className="text-xl font-semibold">No Images Found</h2>
            <p>Add recipes with images to see them here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {imageProducts.map(product => (
              <Link key={product.id} href={`/recipes/${product.id}`} passHref>
                <Card className="bg-white rounded-2xl shadow-sm overflow-hidden aspect-square cursor-pointer group">
                  <div className="relative w-full h-full">
                    <Image
                      src={product.imageUrl}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={product.imageHint}
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/60 to-transparent">
                      <p className="text-white text-xs font-bold truncate">{product.name}</p>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Bookmark,
  ArrowUpDown,
  Search,
  Pencil,
  LayoutGrid,
  LayoutDashboard,
  List,
  Camera,
  MoreVertical,
  Trash2,
  X,
  Plus,
  Copy,
  Calendar,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useProducts } from '@/hooks/use-products';
import { type Product, type DisplayCategory } from '@/lib/types';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Loader } from '@/components/ui/loader';
import { useMemo, useState, useEffect, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Header } from '@/components/layout/Header';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { useCategories } from '@/hooks/use-categories';
import { iconMap } from '@/lib/icons';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { ActionMenu } from '@/components/layout/ActionMenu';
import Masonry from 'react-masonry-css';
import { format } from 'date-fns';
import { Timestamp } from 'firebase/firestore';

function ProductCard({
  product,
  onDelete,
  onDuplicate,
}: {
  product: Product;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
}) {
  const router = useRouter();
  
  const handleCardClick = () => {
    router.push(`/recipes/${product.id}`);
  };

  return (
    <div onClick={handleCardClick} className="cursor-pointer h-full">
      <Card className="bg-white rounded-2xl p-3 shadow-sm relative overflow-visible flex flex-col h-full">
        <div className="bg-gray-100 rounded-xl mb-3 aspect-square relative flex items-center justify-center">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover rounded-xl"
              data-ai-hint={product.imageHint}
            />
          ) : (
            <Camera className="h-10 w-10 text-gray-300" />
          )}
        </div>
        <div className="flex-grow flex flex-col justify-between min-h-[5rem]">
          <div>
            <h3 className="font-bold text-sm line-clamp-2">{product.name}</h3>
            <p className="text-xs text-gray-500 truncate">{product.category}</p>
          </div>
        </div>
        <div className="absolute bottom-1 right-1 z-10">
          <ActionMenu product={product} onDelete={onDelete} onDuplicate={onDuplicate} />
        </div>
      </Card>
    </div>
  );
}

function ProductListCard({
  product,
  onDelete,
  onDuplicate,
}: {
  product: Product;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
}) {
  const router = useRouter();

  const handleCardClick = () => {
    router.push(`/recipes/${product.id}`);
  };

  return (
    <div onClick={handleCardClick} className="cursor-pointer relative">
      <Card className="bg-white p-3 rounded-2xl shadow-sm flex items-center w-full">
        <div className="bg-gray-100 rounded-xl mr-4 w-24 h-24 relative aspect-square flex items-center justify-center">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover rounded-xl"
              data-ai-hint={product.imageHint}
            />
          ) : (
            <Camera className="h-10 w-10 text-gray-300" />
          )}
        </div>
        <div className="min-w-0 flex-1 flex flex-col justify-center pr-8">
          <h3 className="font-bold text-sm">{product.name}</h3>
          <p className="text-xs text-gray-500">{product.category}</p>
        </div>
      </Card>
      <div className="absolute top-1/2 right-3 -translate-y-1/2 z-10">
          <ActionMenu product={product} onDelete={onDelete} onDuplicate={onDuplicate} direction='vertical'/>
        </div>
    </div>
  );
}

function MasonryProductCard({ product, className, onDelete, onDuplicate }: { product: Product, className?: string, onDelete: (id: string) => void, onDuplicate: (id: string) => void }) {
    const router = useRouter();
    
    const handleCardClick = () => {
        router.push(`/recipes/${product.id}`);
    };

    return (
        <Card onClick={handleCardClick} className={cn("cursor-pointer break-inside-avoid rounded-xl shadow-sm flex flex-col relative group", className)}>
            <div className="bg-gray-100 aspect-square relative flex items-center justify-center rounded-t-xl overflow-hidden flex-grow">
                {product.imageUrl ? (
                    <Image
                        src={product.imageUrl}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={product.imageHint}
                    />
                ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                        <Camera className="h-10 w-10 text-gray-400" />
                    </div>
                )}
            </div>
            <div className="absolute top-1 right-1 z-10 transition-opacity">
              <ActionMenu product={product} onDelete={onDelete} onDuplicate={onDuplicate} direction="vertical-down" />
            </div>
            <CardContent className="p-4 bg-white rounded-b-xl flex flex-col justify-center min-h-[4.5rem]">
                <h3 className="text-sm font-bold line-clamp-2 mb-1">{product.name}</h3>
                <p className="text-xs text-gray-400">{product.category}</p>
            </CardContent>
        </Card>
    );
}

type SortDirection = 'asc' | 'desc';
type ViewMode = 'card' | 'list' | 'masonry';

const ITEMS_PER_PAGE = 12;

export default function RecipesPage() {
  const { products, loading: productsLoading, toggleFavorite, deleteProduct, duplicateProduct } = useProducts();
  const { allCategories, loading: categoriesLoading } = useCategories();
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState<ViewMode>('card');
  const [currentPage, setCurrentPage] = useState(1);
  const { toast } = useToast();

  const displayCategories: DisplayCategory[] = useMemo(() => {
    return allCategories
      .map((c) => ({
        ...c,
        icon: iconMap[c.icon] || iconMap.Archive,
      }))
      .filter((c) => c.name !== 'Uncategorized');
  }, [allCategories]);

  const handleSort = () => {
    setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
  };

  const handleDelete = (id: string) => {
    const product = products.find(p => p.id === id);
    if (product) {
        deleteProduct(id);
        toast({
            title: 'Recipe Deleted',
            description: `${product.name} has been successfully deleted.`,
        });
    }
  };

  const handleDuplicate = (id: string) => {
    const product = products.find(p => p.id === id);
    if (product) {
      duplicateProduct(id);
      toast({
        title: 'Recipe Duplicated',
        description: `A copy of "${product.name}" has been created.`,
      });
    }
  };

  const filteredProducts = useMemo(() => {
    if (!products) return [];
    
    let results = products;

    if (selectedCategory !== 'All') {
      results = results.filter(
        (p) => p.category?.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (searchQuery) {
      results = results.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return [...results].sort((a, b) => {
      const dir = sortDirection === 'asc' ? 1 : -1;
      return a.name.localeCompare(b.name) * dir;
    });
  }, [products, sortDirection, searchQuery, selectedCategory]);
  
  const pageCount = useMemo(() => {
    if (viewMode === 'masonry') return 1; // Masonry view shows all items
    return Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  }, [filteredProducts, viewMode]);

  const paginatedProducts = useMemo(() => {
    if (viewMode === 'masonry') return filteredProducts;
    return filteredProducts.slice(
      (currentPage - 1) * ITEMS_PER_PAGE,
      currentPage * ITEMS_PER_PAGE
    );
  }, [filteredProducts, currentPage, viewMode]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  }

  const masonryBreakpoints = {
    default: 2,
    // you can add more breakpoints here for different screen sizes
  };
  
  const masonryHeights = ['h-48', 'h-60', 'h-72', 'h-80', 'h-96'];

  if (productsLoading || categoriesLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader />
      </div>
    );
  }

  return (
    <div data-page="recipes" className="flex flex-col min-h-screen">
      <div className="flex flex-col p-6 space-y-8 bg-gray-50 flex-grow">
        <Header 
          title="Recipes" 
          onSearch={setSearchQuery}
          rightActionHref='/recipes/new'
        />

        <div className="space-y-4 -mt-4">
            <div className="flex items-center gap-2">
            <div className="relative flex-grow flex items-center bg-white rounded-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                <Input
                placeholder="Search recipes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-gray-400 placeholder:text-sm"
                />
            </div>
            <div className="flex items-center bg-white rounded-md p-1">
              <Button variant="ghost" size="icon" className={cn('h-8 w-8', viewMode === 'card' ? 'bg-gray-100' : '')} onClick={() => setViewMode('card')}>
                <LayoutGrid className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className={cn('h-8 w-8', viewMode === 'list' ? 'bg-gray-100' : '')} onClick={() => setViewMode('list')}>
                <List className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className={cn('h-8 w-8', viewMode === 'masonry' ? 'bg-gray-100' : '')} onClick={() => setViewMode('masonry')}>
                <LayoutDashboard className="h-4 w-4" />
              </Button>
            </div>
            <Button variant="ghost" size="icon" onClick={handleSort}>
                <ArrowUpDown className={cn('h-4 w-4 transition-transform', sortDirection === 'desc' ? 'rotate-180' : '')} />
            </Button>
            </div>
            <Carousel
                opts={{ align: 'start', loop: false, dragFree: true }}
                className="w-full no-scrollbar"
            >
                <CarouselContent className="-ml-2">
                {displayCategories.map(({ name, icon: Icon }) => (
                    <CarouselItem key={name} className="basis-auto pl-2">
                      <Button
                        onClick={() => setSelectedCategory(name)}
                        variant={selectedCategory === name ? 'default' : 'outline'}
                        className={cn(
                          'rounded-md h-[80px] w-[80px] p-2 flex flex-col justify-between items-start',
                          selectedCategory !== name && 'bg-white text-gray-700'
                        )}
                      >
                        <Icon className="h-4 w-4" />
                        <span className="text-xs font-semibold">{name}</span>
                      </Button>
                    </CarouselItem>
                ))}
                <CarouselItem className="basis-auto pl-2">
                  <Link href="/categories">
                    <Button variant="outline" className="bg-gray-200 text-gray-600 rounded-md h-[80px] w-[80px] p-0">
                      <MoreVertical className="h-5 w-5" />
                    </Button>
                  </Link>
                </CarouselItem>
                </CarouselContent>
            </Carousel>
        </div>

        <div className='space-y-4'>
          <div className="text-sm text-gray-500">
            Total <span className="font-bold">{filteredProducts.length}</span> recipes in <span className="font-bold">{selectedCategory}</span>
          </div>
            {viewMode === 'card' && (
            <div className="grid grid-cols-2 gap-4">
                {paginatedProducts.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    onDelete={handleDelete}
                    onDuplicate={handleDuplicate}
                />
                ))}
            </div>
            )}
            {viewMode === 'list' && (
            <div className="space-y-4">
                {paginatedProducts.map((product) => (
                <ProductListCard
                    key={product.id}
                    product={product}
                    onDelete={handleDelete}
                    onDuplicate={handleDuplicate}
                />
                ))}
            </div>
            )}
            {viewMode === 'masonry' && (
            <Masonry
                breakpointCols={masonryBreakpoints}
                className="my-masonry-grid"
                columnClassName="my-masonry-grid_column"
            >
                {paginatedProducts.map((product, index) => (
                <div key={product.id}>
                    <MasonryProductCard 
                    product={product} 
                    className={masonryHeights[index % masonryHeights.length]}
                    onDelete={handleDelete}
                    onDuplicate={handleDuplicate}
                    />
                </div>
                ))}
            </Masonry>
            )}
        </div>
      </div>

      {paginatedProducts.length > 0 && viewMode !== 'masonry' && (
        <div className="p-6 bg-gray-50">
          {pageCount > 1 ? (
            <Pagination
              currentPage={currentPage}
              pageCount={pageCount}
              onPageChange={handlePageChange}
            />
          ) : (
            <div className="flex justify-center items-center text-sm text-muted-foreground">
              1 / 1
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Pagination({ currentPage, pageCount, onPageChange }: { currentPage: number, pageCount: number, onPageChange: (page: number) => void }) {
  const getPageNumbers = () => {
    const pages = [];
    if (pageCount <= 5) {
      for (let i = 1; i <= pageCount; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, '...', pageCount);
      } else if (currentPage >= pageCount - 2) {
        pages.push(1, '...', pageCount - 3, pageCount - 2, pageCount - 1, pageCount);
      } else {
        pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', pageCount);
      }
    }
    return pages;
  };

  return (
    <div className="flex justify-center items-center space-x-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        Previous
      </Button>
      {getPageNumbers().map((page, index) =>
        typeof page === 'string' ? (
          <span key={`ellipsis-${index}`} className="px-1 py-2 text-sm">
            {page}
          </span>
        ) : (
          <Button
            key={page}
            variant={currentPage === page ? 'default' : 'outline'}
            size="sm"
            onClick={() => onPageChange(page)}
            className="w-9"
          >
            {page}
          </Button>
        )
      )}
      <Button
        variant="outline"
        size="sm"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === pageCount}
      >
        Next
      </Button>
    </div>
  );
}

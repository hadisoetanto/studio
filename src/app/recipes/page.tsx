
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Bookmark,
  ArrowUpDown,
  Search,
  Pencil,
  LayoutGrid,
  List,
  Camera,
  MoreVertical,
  Trash2,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useProducts } from '@/hooks/use-products';
import { type Product, type DisplayCategory } from '@/lib/types';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Loader } from '@/components/ui/loader';
import { useMemo, useState } from 'react';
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from '@/hooks/use-toast';

function ProductCard({
  product,
  onToggleFavorite,
  onDelete,
}: {
  product: Product;
  onToggleFavorite: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const router = useRouter();
  
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onToggleFavorite(product.id);
  };
  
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
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-white/70">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href={`/recipes/${product.id}/edit`} className="cursor-pointer">
                  <Pencil className="mr-2 h-4 w-4" />
                  <span>Edit</span>
                </Link>
              </DropdownMenuItem>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="cursor-pointer text-destructive focus:bg-destructive/10 focus:text-destructive">
                    <Trash2 className="mr-2 h-4 w-4" />
                    <span>Delete</span>
                  </DropdownMenuItem>
                </AlertDialogTrigger>
                <AlertDialogContent variant="destructive">
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will permanently delete this recipe.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => onDelete(product.id)}>Delete</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </Card>
    </div>
  );
}

function ProductListCard({
  product,
  onToggleFavorite,
  onDelete,
}: {
  product: Product;
  onToggleFavorite: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const router = useRouter();

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onToggleFavorite(product.id);
  };
  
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
        <div className="flex-grow h-[4.5rem] flex flex-col justify-center">
          <h3 className="font-bold text-sm truncate">{product.name}</h3>
          <p className="text-xs text-gray-500 truncate">{product.category}</p>
        </div>
      </Card>
      <div className="absolute top-1/2 right-2 -translate-y-1/2 z-10">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-white/70">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href={`/recipes/${product.id}/edit`} className="cursor-pointer">
                  <Pencil className="mr-2 h-4 w-4" />
                  <span>Edit</span>
                </Link>
              </DropdownMenuItem>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="cursor-pointer text-destructive focus:bg-destructive/10 focus:text-destructive">
                    <Trash2 className="mr-2 h-4 w-4" />
                    <span>Delete</span>
                  </DropdownMenuItem>
                </AlertDialogTrigger>
                <AlertDialogContent variant="destructive">
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will permanently delete this recipe.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={() => onDelete(product.id)}>Delete</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
    </div>
  );
}

type SortDirection = 'asc' | 'desc';
type ViewMode = 'card' | 'list';

const ITEMS_PER_PAGE = 12;

export default function RecipesPage() {
  const { products, loading: productsLoading, toggleFavorite, deleteProduct } = useProducts();
  const { categories, loading: categoriesLoading } = useCategories();
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState<ViewMode>('card');
  const [currentPage, setCurrentPage] = useState(1);
  const { toast } = useToast();

  const displayCategories: DisplayCategory[] = useMemo(() => {
    return categories
      .map((c) => ({
        ...c,
        icon: iconMap[c.icon] || iconMap.Archive,
      }))
      .filter((c) => c.name !== 'Uncategorized');
  }, [categories]);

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
    return Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  }, [filteredProducts]);

  const paginatedProducts = useMemo(() => {
    return filteredProducts.slice(
      (currentPage - 1) * ITEMS_PER_PAGE,
      currentPage * ITEMS_PER_PAGE
    );
  }, [filteredProducts, currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  }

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
          showSearch={false}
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
            </div>
            <Button variant="ghost" size="icon" onClick={handleSort}>
                <ArrowUpDown className={cn('h-4 w-4 transition-transform', sortDirection === 'desc' ? 'rotate-180' : '')} />
            </Button>
            </div>
            <Carousel
                opts={{ align: 'start', loop: false }}
                className="w-full no-scrollbar"
            >
                <CarouselContent className="-ml-2">
                {displayCategories.map(({ name, icon: Icon }) => (
                    <CarouselItem key={name} className="basis-1/4 pl-2">
                    <div
                        onClick={() => setSelectedCategory(name)}
                        className={cn(
                        'flex items-center justify-center w-full aspect-square rounded-xl transition-colors duration-300 cursor-pointer',
                        selectedCategory === name
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-white text-gray-400'
                        )}
                    >
                        <Icon
                        className="h-6 w-6"
                        />
                    </div>
                    </CarouselItem>
                ))}
                <CarouselItem className="basis-1/4 pl-2">
                  <Link href="/categories" className="w-full">
                    <div className="flex items-center justify-center w-full aspect-square rounded-xl bg-white text-gray-400">
                      <Pencil className="h-6 w-6" />
                    </div>
                  </Link>
                </CarouselItem>
                </CarouselContent>
            </Carousel>
        </div>

        {viewMode === 'card' ? (
          <div className="grid grid-cols-2 gap-4">
            {paginatedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onToggleFavorite={toggleFavorite}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {paginatedProducts.map((product) => (
              <ProductListCard
                key={product.id}
                product={product}
                onToggleFavorite={toggleFavorite}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>

      {paginatedProducts.length > 0 && (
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

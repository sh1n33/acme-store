// @ts-nocheck
// Note: This file uses mocked data and inlined component logic for simplicity,
// as requested. It should be used in a Next.js App Router environment with Tailwind CSS configured.

import React, { Suspense } from 'react';
import Link from 'next/link';
import Header from "../../components/Header";

// --- UTILITIES & TYPES (Inlined from vercel/commerce source files) ---

type SortFilterItem = {
  title: string;
  slug: string | null;
  sortKey: 'RELEVANCE' | 'BEST_SELLING' | 'CREATED_AT' | 'PRICE';
  reverse: boolean;
};

type Collection = {
    handle: string;
    title: string;
    path: string;
};

type Product = {
    handle: string;
    title: string;
    featuredImageUrl: string;
    price: {
        amount: string;
        currencyCode: string;
    }
};

const mockClsx = (
  ...args: (string | { [key: string]: boolean | undefined } | undefined)[]
) => {
  let classes = '';
  for (const arg of args) {
    if (typeof arg === 'string' && arg) {
      classes += (classes ? ' ' : '') + arg;
    } else if (typeof arg === 'object' && arg !== null) {
      for (const key in arg) {
        if (arg[key]) {
          classes += (classes ? ' ' : '') + key;
        }
      }
    }
  }
  return classes;
};

const mockSorting: SortFilterItem[] = [
  { title: 'Relevance', slug: null, sortKey: 'RELEVANCE', reverse: false },
  { title: 'Trending', slug: 'trending-desc', sortKey: 'BEST_SELLING', reverse: false },
  { title: 'Latest arrivals', slug: 'latest-desc', sortKey: 'CREATED_AT', reverse: true },
  { title: 'Price: Low to high', slug: 'price-asc', sortKey: 'PRICE', reverse: false },
  { title: 'Price: High to low', slug: 'price-desc', sortKey: 'PRICE', reverse: true }
];

// Mocked Collections Data (used for left sidebar)
const mockCollections: Collection[] = [
    { handle: '', title: 'All', path: '/search' },
    { handle: 'bags', title: 'Bags', path: '/search/bags' },
    { handle: 'drinkware', title: 'Drinkware', path: '/search/drinkware' },
    { handle: 'electronics', title: 'Electronics', path: '/search/electronics' },
    { handle: 'footwear', title: 'Footwear', path: '/search/footwear' },
    { handle: 'headwear', title: 'Headwear', path: '/search/headwear' },
    { handle: 'hoodies', title: 'Hoodies', path: '/search/hoodies' },
    { handle: 'jackets', title: 'Jackets', path: '/search/jackets' },
    { handle: 'kids', title: 'Kids', path: '/search/kids' },
    { handle: 'pets', title: 'Pets', path: '/search/pets' },
    { handle: 'shirts', title: 'Shirts', path: '/search/shirts' },
    { handle: 'stickers', title: 'Stickers', path: '/search/stickers' }
];

// Mocked Products Data (based on screenshot)
const mockProducts: Product[] = [
    { handle: 'acme-keyboard', title: 'Acme Keyboard', featuredImageUrl: 'https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fkeyboard.png%3Fv%3D1690003507&w=1080&q=75', price: { amount: '150.00', currencyCode: 'USD' } },
    { handle: 'acme-t-shirt', title: 'Acme T-shirt', featuredImageUrl: 'https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Ft-shirt-color-black.png%3Fv%3D1690003675&w=1080&q=75', price: { amount: '20.00', currencyCode: 'USD' } },
    { handle: 'acme-hoodie', title: 'Acme Hoodie', featuredImageUrl: 'https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fhoodie-1.png%3Fv%3D1690003482&w=1080&q=75', price: { amount: '50.00', currencyCode: 'USD' } },
    { handle: 'acme-cowboy-hat', title: 'Acme Cowboy Hat', featuredImageUrl: 'https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fcowboy-hat-black-1.png%3Fv%3D1690208765&w=1080&q=75', price: { amount: '160.00', currencyCode: 'USD' } },
    { handle: 'acme-sticker', title: 'Acme Sticker', featuredImageUrl: 'https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fsticker.png%3Fv%3D1690003619&w=1080&q=75', price: { amount: '4.00', currencyCode: 'USD' } },
    { handle: 'acme-mug', title: 'Acme Mug', featuredImageUrl: 'https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fmug-1.png%3Fv%3D1690003527&w=2048&q=75', price: { amount: '15.00', currencyCode: 'USD' } }
];

// --- INLINED COMPONENTS (Simplified and Styled) ---

// Inlined: Price (from components/price.tsx)
const Price = ({ amount, className, currencyCode = 'USD' }) => (
  <p className={className}>
    {`${new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency: currencyCode,
      currencyDisplay: 'narrowSymbol'
    }).format(parseFloat(amount))}`}
    <span className={'ml-1 inline'}>{`${currencyCode}`}</span>
  </p>
);

// Inlined: Label (from components/label.tsx)
const Label = ({ title, amount, currencyCode }) => {
  return (
    <div className={mockClsx('absolute bottom-0 left-0 flex w-full px-4 pb-4 @container/label')}>
      <div className="flex items-center rounded-full border bg-white/70 p-1 text-xs font-semibold text-black backdrop-blur-md dark:border-neutral-800 dark:bg-black/70 dark:text-white">
        <h3 className="mr-4 line-clamp-2 grow pl-2 leading-none tracking-tight">{title}</h3>
        <Price
          className="flex-none rounded-full bg-blue-600 p-2 text-white"
          amount={amount}
          currencyCode={currencyCode}
        />
      </div>
    </div>
  );
};

// Inlined: GridTileImage (from components/grid/tile.tsx)
const GridTileImage = ({ label, src, alt }) => {
  return (
    <div
      className={mockClsx(
        'group flex h-full w-full items-center justify-center overflow-hidden rounded-lg border bg-white dark:bg-black',
        {
          relative: label,
          'border-neutral-200 dark:border-neutral-800': true
        }
      )}
    >
        {/* Placeholder for the image, applying object-contain styling */}
        <div className="relative h-full w-full object-contain transition duration-300 ease-in-out group-hover:scale-105">
            {/* Mock image path, replace with your actual asset path */}
            <img src={src} alt={alt} className="w-full h-full object-cover dark:bg-neutral-900" />
        </div>
        
      {label ? (
        <Label
          title={label.title}
          amount={label.amount}
          currencyCode={label.currencyCode}
        />
      ) : null}
    </div>
  );
};

// Inlined: Grid / Grid.Item
const Grid = (props: React.ComponentProps<'ul'>) => (
    <ul {...props} className={mockClsx('grid grid-flow-row gap-4', props.className)}>
        {props.children}
    </ul>
);

const GridItem = (props: React.ComponentProps<'li'>) => (
    <li {...props} className={mockClsx('aspect-square transition-opacity', props.className)}>
        {props.children}
    </li>
);

// Inlined: ProductGridItems (Renders the core product grid from components/layout/product-grid-items.tsx)
const ProductGridItems = ({ products }: { products: Product[] }) => (
    <>
        {products.map((product) => (
            <GridItem key={product.handle} className="animate-fadeIn">
                <Link
                    className="relative inline-block h-full w-full"
                    href={`/product/${product.handle}`}
                    prefetch={true}
                >
                    <GridTileImage
                        alt={product.title}
                        label={{
                            title: product.title,
                            amount: product.price.amount,
                            currencyCode: product.price.currencyCode
                        }}
                        src={product.featuredImageUrl}
                        fill={true}
                        sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                    />
                </Link>
            </GridItem>
        ))}
    </>
);

// Inlined: Footer (Simplified but retaining key classes)
const Footer = () => (
  <footer className="text-sm text-neutral-500 dark:text-neutral-400">
    <div className="border-t border-neutral-200 py-6 text-sm dark:border-neutral-700">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-1 px-4 md:flex-row md:gap-0 md:px-4 min-[1320px]:px-0">
        <p>&copy; 2024 ACME. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

// Inlined: FilterItem (for both Collections and Sorting, from components/layout/search/filter/item.tsx)
const FilterItem = ({ title, isActive, isCollection }) => {
    // Mock URL generation logic
    const href = isCollection ? `/search/${title.toLowerCase()}` : `/search?sort=${title.split(' ').join('-').toLowerCase()}`;

    return (
        <li className={mockClsx('mt-2 flex text-black dark:text-white')} key={title}>
            <Link
                href={href}
                className={mockClsx(
                    'w-full text-sm underline-offset-4 hover:underline dark:hover:text-neutral-100',
                    {
                        'underline underline-offset-4': isActive,
                        'text-neutral-500 dark:text-neutral-400': !isCollection // Apply to sort items
                    }
                )}
            >
                {title}
            </Link>
        </li>
    );
};

// Inlined: FilterList (Generic filter renderer from components/layout/search/filter/index.tsx)
const FilterList = ({ list, title, activeValue, isCollection }) => (
    <nav>
        <h3 className="hidden text-xs text-neutral-500 md:block dark:text-neutral-400">
            {title}
        </h3>
        <ul className="hidden md:block">
            {list.map((item, i) => (
                <FilterItem
                    key={i}
                    title={item.title}
                    isActive={activeValue === item.title}
                    isCollection={isCollection}
                />
            ))}
        </ul>
    </nav>
);

// Inlined: Collections (Renders the left sidebar from components/layout/search/collections.tsx)
const CollectionsSidebar = ({ activeCollectionTitle }) => (
    <FilterList
        list={mockCollections}
        title="Collections"
        activeValue={activeCollectionTitle}
        isCollection={true}
    />
);

// Inlined: Sorting (Renders the right sidebar)
const SortingSidebar = ({ activeSortTitle }) => (
    <FilterList
        list={mockSorting}
        title="Sort by"
        activeValue={activeSortTitle}
        isCollection={false}
    />
);

// --- MAIN PAGE COMPONENT ---

export default function SearchPageOneFile(props: {
  params: { collection?: string };
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const { collection } = props.params;
  const { sort, q: searchValue } = props.searchParams as { [key: string]: string };

  // --- 1. Determine Active States (Mock logic) ---
  const activeSort = mockSorting.find((item) => item.slug === sort) || mockSorting[0];
  const activeCollection = mockCollections.find((c) => c.handle === (collection || '')) || mockCollections[0];

  const activeSortTitle = activeSort.title;
  const activeCollectionTitle = activeCollection.title;

  // --- 2. Filter Mock Products (Always show all for screenshot parity) ---
  const products = mockProducts; 
  const resultsText = products.length > 1 ? 'results' : 'result';

  return (
    
    // Mimicking the structure and core classes from vercel/commerce/app/search/layout.tsx
    <React.Fragment>
      <Header />
      <div className='h-24'></div>
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-4 text-black md:flex-row dark:text-white">
        
        {/* LEFT SIDEBAR: COLLECTIONS */}
        <div className="order-first w-full flex-none md:max-w-[125px]">
            <Suspense fallback={null}>
                <CollectionsSidebar activeCollectionTitle={activeCollectionTitle} />
            </Suspense>
        </div>

        {/* MIDDLE CONTENT: SEARCH RESULTS */}
        <div className="order-last min-h-screen w-full md:order-none">
            {/* Search metadata header, if applicable */}
            {searchValue ? (
                <p className="mb-4">
                {products.length === 0
                    ? 'There are no products that match '
                    : `Showing ${products.length} ${resultsText} for `}
                <span className="font-bold">&quot;{searchValue}&quot;</span>
                </p>
            ) : null}
            
            {/* Product Grid */}
            {products.length > 0 ? (
                <Grid className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                    <ProductGridItems products={products} />
                </Grid>
            ) : null}
        </div>

        {/* RIGHT SIDEBAR: SORTING */}
        <div className="order-none flex-none md:order-last md:w-[125px]">
            <SortingSidebar activeSortTitle={activeSortTitle} />
        </div>

      </div>
      <Footer />
    </React.Fragment>
  );
}
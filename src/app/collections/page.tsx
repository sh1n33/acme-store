import React from 'react';
import Link from 'next/link';
import Header from '../../components/Header';

const collections = [
  'All', 'Bags', 'Drinkware', 'Electronics', 'Footwear',
  'Headwear', 'Hoodies', 'Jackets', 'Kids', 'Pets',
  'Shirts', 'Stickers'
];

const products = [
  {
    title: 'Acme Keyboard',
    src: 'https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fkeyboard.png%3Fv%3D1690003507&w=1080&q=75',
    price: '150.00 USD'
  },
  {
    title: 'Acme T-shirt',
    src: 'https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Ft-shirt-color-black.png%3Fv%3D1690003675&w=1080&q=75',
    price: '20.00 USD'
  },
  {
    title: 'Acme Hoodie',
    src: 'https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fhoodie-1.png%3Fv%3D1690003482&w=1080&q=75',
    price: '50.00 USD'
  },
  {
    title: 'Acme Cowboy Hat',
    src: 'https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fcowboy-hat-black-1.png%3Fv%3D1690208765&w=1080&q=75',
    price: '160.00 USD'
  },
  {
    title: 'Acme Sticker',
    src: 'https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fsticker.png%3Fv%3D1690003619&w=1080&q=75',
    price: '4.00 USD'
  },
  {
    title: 'Acme Mug',
    src: 'https://demo.vercel.store/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0754%2F3727%2F7491%2Ffiles%2Fmug-1.png%3Fv%3D1690003527&w=2048&q=75',
    price: '15.00 USD'
  }
];

const ProductGrid = () => (
  <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
    {products.map((p, i) => (
      <li
        key={i}
        className="aspect-square rounded-lg overflow-hidden relative transform transition-all duration-300 hover:scale-105 hover:border hover:border-blue-500"
      >
        <Link href="#">
          <img src={p.src} alt={p.title} className="w-full h-full object-cover" />
          <div className="absolute bottom-0 left-0 w-full px-2 pb-2">
            <div className="flex items-center justify-between bg-white/70 rounded-full p-1 text-xs font-semibold text-black backdrop-blur-md">
              <span className="line-clamp-1">{p.title}</span>
              <span className="ml-2 bg-blue-600 text-white rounded-full px-2 py-1 text-[10px]">{p.price}</span>
            </div>
          </div>
        </Link>
      </li>
    ))}
  </ul>
);

const Sidebar = ({ items }: { items: string[] }) => (
  <ul className="flex flex-col gap-2">
    {items.map((item, i) => (
      <li key={i}>
        <Link href="#" className="hover:underline">{item}</Link>
      </li>
    ))}
  </ul>
);

export default function SearchPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black text-black dark:text-white">
      <Header />
      <div className='h-18'></div>
      <div className="flex max-w-7xl mx-auto gap-8 px-4 py-8">
        <aside className="w-32">
          <Sidebar items={collections} />
        </aside>

        <main className="flex-1">
          <ProductGrid />
        </main>

        <aside className="w-32">
          <Sidebar items={['Relevance', 'Trending', 'Latest arrivals', 'Price: Low to high', 'Price: High to low']} />
        </aside>
      </div>
      <footer className="text-center py-4 text-sm text-gray-500 dark:text-gray-400">
        &copy; 2024 ACME. All rights reserved.
      </footer>
    </div>
  );
}
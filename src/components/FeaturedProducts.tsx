'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

type Product = {id: string; name: string; price: number; image: string; category: string};

const products = [
  {id: "1", name: "Premium Cotton Shirt", price: 89.99, image: "/shirt.png", category: "Essentials"},
  {id: "2", name: "Designer Denim Jacket", price: 199.99, image: "/jacket.png", category: "Outerwear"},
  {id: "3", name: "Leather Crossbody Bag", price: 159.99, image: "/bag.png", category: "Accessories"},
  {id: "4", name: "Cashmere Sweater", price: 249.99, image: "/sweater.png", category: "Knitwear"}
];

const extendedProducts = [...products, ...products, ...products];

export default function FeaturedProducts() {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [running, setRunning] = useState(true);
  const CARD_WIDTH = 300;

  useEffect(() => {
    if (!running) return;
    const scrollInterval = setInterval(() => {
      setScrollPosition((prev) => {
        const newPosition = prev - 1;
        if (Math.abs(newPosition) >= (products.length * CARD_WIDTH)) return 0;
        return newPosition;
      });
    }, 20);
    return () => clearInterval(scrollInterval);
  }, [running]);

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Featured Collection</h2>
            <p className="mt-2 text-gray-500">Discover our handpicked selection of premium pieces.</p>
          </div>
          <Link href="/collections" className="text-sm font-medium text-gray-900 hover:text-gray-700 transition-colors">View All <span aria-hidden="true">→</span></Link>
        </div>
        <div className="relative">
          <div className="sm:hidden -mx-4 px-4 overflow-x-auto touch-pan-x scrollbar-hide flex gap-4">
            {products.map((product) => (
              <Link key={product.id} href={`/products/${product.id}`} className="snap-start w-[220px] flex-shrink-0">
                <div className="aspect-[4/5] relative overflow-hidden bg-gray-100 rounded-lg mb-3">
                  <Image src={product.image} alt={product.name} fill className="object-cover object-center"/>
                </div>
                <p className="text-sm text-gray-500 mb-1">{product.category}</p>
                <h3 className="text-base font-medium text-gray-900 mb-1">{product.name}</h3>
                <p className="text-lg font-semibold text-gray-900">${product.price.toFixed(2)}</p>
              </Link>
            ))}
          </div>

          <motion.div className="hidden sm:flex gap-8" style={{x: scrollPosition, width: 'max-content'}} onMouseEnter={() => setRunning(false)} onMouseLeave={() => setRunning(true)}>
            {extendedProducts.map((product, index) => (
              <div key={`${product.id}-${index}`} className="w-[220px] sm:w-[260px] md:w-[300px] flex-shrink-0 group">
                <Link href={`/products/${product.id}`}>
                  <div className="aspect-[4/5] relative overflow-hidden bg-gray-100 rounded-lg mb-4">
                    <Image src={product.image} alt={product.name} fill className="object-cover object-center group-hover:scale-105 transition-transform duration-300"/>
                    <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-white text-sm font-medium">Quick View</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">{product.category}</p>
                    <h3 className="text-base font-medium text-gray-900 mb-1">{product.name}</h3>
                    <p className="text-lg font-semibold text-gray-900">${product.price.toFixed(2)}</p>
                  </div>
                </Link>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
'use client';

import Link from "next/link";
import { useState } from "react";
import { ShoppingBag, Search, Menu, X } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="w-full bg-white shadow-sm fixed top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold tracking-tight text-gray-700">ACME</span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/collections" className="text-gray-700 hover:text-black transition">
              Collections
            </Link>
            <Link href="/new-arrivals" className="text-gray-700 hover:text-black transition">
              New Arrivals
            </Link>
            <Link href="/sale" className="text-gray-700 hover:text-black transition">
              Sale
            </Link>
          </nav>

          <div className="hidden md:flex items-center space-x-6">
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="text-gray-700 hover:text-black transition"
            >
              <Search className="h-5 w-5" />
            </button>
            <Link href="/cart" className="text-gray-700 hover:text-black transition">
              <ShoppingBag className="h-5 w-5" />
            </Link>
          </div>

          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 hover:text-black transition"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
            <Link 
              href="/collections" 
              className="block px-3 py-2 text-gray-700 hover:text-black transition"
            >
              Collections
            </Link>
            <Link 
              href="/new-arrivals" 
              className="block px-3 py-2 text-gray-700 hover:text-black transition"
            >
              New Arrivals
            </Link>
            <Link 
              href="/sale" 
              className="block px-3 py-2 text-gray-700 hover:text-black transition"
            >
              Sale
            </Link>
            <Link 
              href="/cart" 
              className="block px-3 py-2 text-gray-700 hover:text-black transition"
            >
              Cart
            </Link>
          </div>
        </div>
      )}

      {isSearchOpen && (
        <div className="absolute top-16 left-0 w-full bg-white border-t shadow-lg p-4">
          <div className="max-w-7xl mx-auto">
            <input
              type="search"
              placeholder="Search products..."
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>
        </div>
      )}



    </header>
  );
}
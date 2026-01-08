"use client";

import React, { useState, useEffect } from 'react';
import { Search, Heart, ShoppingBag } from 'lucide-react';

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Bar - Hides on scroll */}
      <div
        className={`bg-[#F5F5F5] transition-all duration-300 ${scrolled ? 'h-0 opacity-0 overflow-hidden' : 'h-9 opacity-100'
          }`}
      >
        <div className="flex items-center justify-between px-10 h-9 max-w-[1920px] mx-auto">
          {/* Left: Jordan & Converse Logos */}
          <div className="flex items-center gap-6">
            {/* Jordan Logo */}
            <a href="#" className="hover:opacity-70 transition-opacity">
              <img
                src="https://upload.wikimedia.org/wikipedia/en/3/37/Jumpman_logo.svg"
                alt="Jordan"
                className="h-4 w-auto"
              />
            </a>

            {/* Converse Logo */}
            <a href="#" className="hover:opacity-70 transition-opacity">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/3/30/Converse_logo.svg"
                alt="Converse"
                className="h-4 w-auto"
              />
            </a>
          </div>

          {/* Right: Utility Links */}
          <div className="flex items-center gap-4 text-xs font-bold text-[#111111]">
            <a href="#" className="hover:text-gray-600 transition-colors">Find a Store</a>
            <span className="text-gray-400">|</span>
            <a href="#" className="hover:text-gray-600 transition-colors">Help</a>
            <span className="text-gray-400">|</span>
            <a href="#" className="hover:text-gray-600 transition-colors">Join Us</a>
            <span className="text-gray-400">|</span>
            <a href="#" className="hover:text-gray-600 transition-colors">Sign In</a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white shadow-sm">
        <div className="flex items-center justify-between px-10 h-[60px] max-w-[1920px] mx-auto">
          {/* Nike Swoosh Logo */}
          <a href="#" className="flex items-center hover:opacity-70 transition-opacity">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg"
              alt="Nike"
              className="h-6 md:h-8 w-auto"
            />
          </a>

          {/* Navigation Menu */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-lg font-semibold hover:underline underline-offset-4 transition-all">
              New
            </a>
            <a href="#" className="text-lg font-semibold hover:underline underline-offset-4 transition-all">
              Men
            </a>
            <a href="#" className="text-lg font-semibold hover:underline underline-offset-4 transition-all">
              Women
            </a>
            <a href="#" className="text-lg font-semibold hover:underline underline-offset-4 transition-all">
              Kids
            </a>
            <a href="#" className="text-lg font-semibold hover:underline underline-offset-4 transition-all">
              Sport
            </a>
            <a href="#" className="text-lg font-semibold hover:underline underline-offset-4 transition-all">
              Sale
            </a>
          </nav>

          {/* Right Side: Search Bar & Icons */}
          <div className="flex items-center gap-4">
            {/* Search Bar */}
            <div className="hidden lg:flex items-center bg-[#F5F5F5] rounded-full px-4 py-2 hover:bg-[#E5E5E5] transition-colors w-[160px]">
              <Search className="h-5 w-5 text-gray-600" strokeWidth={1.5} />
              <input
                type="text"
                placeholder="Search"
                className="bg-transparent border-none outline-none ml-2 w-full text-sm"
              />
            </div>

            {/* Wishlist Icon */}
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Heart className="h-6 w-6" strokeWidth={1.5} />
            </button>

            {/* Shopping Bag Icon */}
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <ShoppingBag className="h-6 w-6" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

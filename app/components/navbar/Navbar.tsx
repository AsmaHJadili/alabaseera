"use client";

import React, { useState } from 'react';
import Link from 'next/link';


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* الـ Overlay: تظهر فقط عند فتح القائمة وتغطي كامل الشاشة */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <nav className="fixed top-4 left-4 right-4 z-50 bg-white/80 backdrop-blur-lg rounded-2xl border border-emerald-100 px-6 py-4 flex items-center justify-center shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
        
        {/* الشعار */}
        <div className="absolute right-6 flex items-center">
          <img src="/images/alabaseera_logo.png" alt="شعار على بصيرة" className="h-10 w-auto" />
        </div>

        {/* الروابط */}
        <ul className="hidden md:flex gap-12 font-medium text-emerald-900/80">
          <li><Link href="/" className="hover:text-emerald-700 transition">الرئيسية</Link></li>
          <li><a href="#visit" className="hover:text-emerald-700 transition">الزيارات</a></li>
          <li><a href="#about"  className="hover:text-emerald-700 transition">من نحن</a></li>
        </ul>

        {/* أيقونة القائمة */}
        <button 
          className="absolute left-6 md:hidden flex flex-col gap-1.5 p-2 z-50"
          onClick={() => setIsOpen(!isOpen)}
        >
          {/* هنا قمت بتعديل الأيقونة لتتحول إلى X بشكل أوضح عند الفتح */}
          <span className={`w-6 h-0.5 bg-emerald-900 transition-all ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-emerald-900 transition-all ${isOpen ? 'opacity-0' : ''}`}></span>
          <span className={`w-6 h-0.5 bg-emerald-900 transition-all ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
        </button>

        {/* القائمة المنسدلة */}
        <div 
          className={`absolute top-20 left-4 right-4 bg-white/95 backdrop-blur-lg border border-emerald-100 p-8 rounded-2xl shadow-2xl flex flex-col items-center gap-6 z-50 md:hidden transition-all duration-300 ease-in-out transform ${
            isOpen 
              ? 'opacity-100 scale-100 translate-y-0' 
              : 'opacity-0 scale-95 -translate-y-4 pointer-events-none'
          }`}
        >
          <Link href="/" className="text-emerald-900 font-bold" onClick={() => setIsOpen(false)}>الرئيسية</Link>
          <a href="#visit" className="text-emerald-900 font-bold" onClick={() => setIsOpen(false)}>الزيارات</a>
          <a href="#about" className="text-emerald-900 font-bold" onClick={() => setIsOpen(false)}> من نحن</a>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
"use client";

import React, { useState } from "react";
import Link from "next/link";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "الرئيسية", path: "/" },
    { name: "عن البرنامج", path: "/about" },
    { name: "المسارات", path: "/courses" },
    { name: "الأنشطة", path: "/activites" },
    { name: "الزيارات", path: "/visits" },
    { name: "أثر البرنامج", path: "/impact" },
    { name: "اللجان", path: "/clubs" },
    { name: "تواصل معنا", path: "/contact" },
  ];

  return (
    <nav className="w-full bg-white/90 backdrop-blur-md border-b border-emerald-100 px-6 py-4 flex items-center justify-between shadow-sm sticky top-0 z-50 relative">

      {/* الشعار (جهة اليمين) */}
      <div className="flex items-center z-10">
        <Link href="/">
          <img
            src="/images/alabaseera_logo.png"
            alt="شعار على بصيرة"
            className="h-10 w-auto"
          />
        </Link>
      </div>

      {/* الروابط (متوسطة الشاشة تماماً لسطح المكتب) */}
      <ul className="hidden md:flex items-center gap-8 font-medium text-emerald-900/80 absolute left-1/2 -translate-x-1/2">
        {navLinks.map((link) => (
          <Link key={link.name} href={link.path} className="w-20 text-center hover:text-emerald-700 transition">
            {link.name}
          </Link>
        ))}
      </ul>

      {/* زر تسجيل الدخول في أقصى اليسار (سطح المكتب) */}
      <div className="hidden md:flex items-center z-10 ml-10">
        <Link
          href="/login"
          className=" bg-emerald-800 hover:bg-[#137756] text-white font-bold px-5 py-2 rounded-[var(--radius-md)] text-sm hover:opacity-90 transition shadow-sm"
        >
          إنضم إلينا
        </Link>
      </div>

      {/* زر التبديل (Hamburger) للشاشات الصغيرة */}
      <button
        className="md:hidden flex flex-col gap-1.5 p-2 z-50 focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Menu"
      >
        <span className={`w-6 h-0.5 bg-emerald-900 transition-all ${isOpen ? "rotate-45 translate-y-2" : ""}`}></span>
        <span className={`w-6 h-0.5 bg-emerald-900 transition-all ${isOpen ? "opacity-0" : ""}`}></span>
        <span className={`w-6 h-0.5 bg-emerald-900 transition-all ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
      </button>

      {/* خلفية معتمة للقائمة المنسدلة في الموبايل */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* القائمة المنسدلة (موبايل) */}
      <div
        className={`absolute top-full left-0 right-0 bg-white/95 backdrop-blur-lg border-b border-emerald-100 p-6 shadow-xl flex flex-col items-center gap-4 z-50 md:hidden transition-all duration-300 ease-in-out transform ${
          isOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        {navLinks.map((link) => (
          <Link
            key={link.name}
            href={link.path}
            className="text-emerald-900 font-bold text-lg hover:text-emerald-600 transition py-1"
            onClick={() => setIsOpen(false)}
          >
            {link.name}
          </Link>
        ))}

        {/* زر تسجيل الدخول يظهر أيضاً داخل القائمة في الموبايل */}
        <Link
          href="/login"
          className="w-full text-center bg-emerald-800 hover:bg-[#137756] text-black font-bold py-2.5 rounded-[var(--radius-md)] mt-2 shadow-sm"
          onClick={() => setIsOpen(false)}
        >
          إنضم إلينا
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
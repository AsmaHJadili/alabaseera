"use client";
import Link from "next/link";
import React from "react";
import { FaFacebook, FaTelegram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-emerald-950 text-white pt-16 pb-8">
      <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
        
        {/* القسم الأول: نبذة عن الموقع */}
        <div className="flex flex-col gap-4 text-right">
          <h3 className="text-2xl font-bold text-emerald-400">على بصيرة</h3>
          <p className="text-emerald-100 leading-relaxed text-sm md:text-base">
            برنامج علمي تأسيسي يهدف لبناء الشخصية الإسلامية الواعية في واقع ما
            بعد حرب الإبادة، بتعاون تكاملي مع وزارة الأوقاف والشؤون الدينية
            واتحاد حياة غزة وائتلاف مآذن.
          </p>
        </div>

        {/* القسم الثاني: روابط سريعة */}
        <div className="flex flex-col gap-4 md:gap-6 md:pr-10 text-right">
          <h4 className="text-lg font-bold border-b-2 border-emerald-600 w-fit pb-1">
            روابط هامة
          </h4>
          <ul className="flex flex-col gap-3 text-emerald-100">
            <li>
              <Link href="/" className="hover:text-emerald-400 transition-colors">
                الرئيسية
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-emerald-400 transition-colors">
                من نحن
              </Link>
            </li>
            <li>
              <Link href="/visits" className="hover:text-emerald-400 transition-colors">
                الزيارات الميدانية
              </Link>
            </li>
          </ul>
        </div>

        {/* القسم الثالث: الجهات الداعمة والتواصل */}
        <div className="flex flex-col gap-6 text-right">
          <div>
            <h4 className="text-lg font-bold border-b-2 border-emerald-600 w-fit pb-1 mb-4">
              الشركاء والجهات الداعمة
            </h4>
            <div className="flex flex-col space-y-3 text-emerald-200 text-sm">
              <Link 
                href="https://www.facebook.com/profile.php?id=100095260726945"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400 transition-colors"
              >
                • وزارة الأوقاف والشؤون الدينية - غزة
              </Link>

              <Link 
                href="https://www.facebook.com/GLUNION"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400 transition-colors"
              >
                • اتحاد حياة غزة
              </Link>

              <Link 
                href="https://www.facebook.com/GLUNION"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-400 transition-colors"
              >
                • ائتلاف مآذن
              </Link>
            </div>
          </div>

          {/* أيقونات التواصل الاجتماعي */}
          <div className="flex gap-4">
            <a
              href="https://www.facebook.com/profile.php?id=61575376809558"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-emerald-900 rounded-full hover:bg-emerald-700 transition-colors"
              aria-label="Facebook"
            >
              <FaFacebook size={20} />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61575376809558"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-emerald-900 rounded-full hover:bg-emerald-700 transition-colors"
              aria-label="Telegram"
            >
              <FaTelegram size={20} />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61575376809558"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 bg-emerald-900 rounded-full hover:bg-emerald-700 transition-colors"
              aria-label="Youtube"
            >
              <FaYoutube size={20} />
            </a>
          </div>
        </div>

      </div>

      {/* حقوق النشر */}
      <div className="max-w-[1280px] mx-auto px-6 mt-12 pt-8 border-t border-emerald-900 text-center text-emerald-300 text-sm">
        <p>جميع الحقوق محفوظة لبرنامج على بصيرة © 2026</p>
      </div>
    </footer>
  );
};

export default Footer;
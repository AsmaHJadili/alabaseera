"use client";
import Link from 'next/dist/client/link';
import React from 'react';
import { FaFacebook, FaTwitter, FaTelegram, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-emerald-950 text-white pt-16 pb-8">
      <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* القسم الأول: نبذة عن الموقع */}
        <div className="flex flex-col gap-4">
          <h3 className="text-2xl font-bold text-emerald-400">على بصيرة</h3>
          <p className="text-emerald-100 leading-relaxed">
            برنامج علمي تأسيسي يهدف لبناء الشخصية الإسلامية الواعية في واقع ما بعد حرب الإبادة، 
            بتعاون تكاملي مع وزارة الأوقاف والشؤون الدينية واتحاد حياة غزة وائتلاف مآذن.
          </p>
        </div>

        {/* القسم الثاني: روابط سريعة */}
        <div className="flex flex-col gap-4">
          <h4 className="text-lg font-bold border-b-2 border-emerald-600 w-fit pb-1">روابط هامة</h4>
          <ul className="flex flex-col gap-2 text-emerald-100">
            <li><a href="#" className="hover:text-emerald-400 transition-colors">الرئيسية</a></li>
            <li><a href="/about" className="hover:text-emerald-400 transition-colors">من نحن</a></li>
            <li><a href="/visits" className="hover:text-emerald-400 transition-colors">الزيارات الميدانية</a></li>
          </ul>
        </div>

        {/* القسم الثالث: الجهات الداعمة والتواصل */}
        <div className="flex flex-col gap-6">
          <div>
            <h4 className="text-lg font-bold border-b-2 border-emerald-600 w-fit pb-1 mb-4">الشركاء والجهات الداعمة</h4>
            <div className="text-emerald-200 text-sm space-y-2">
              <Link href="https://www.facebook.com/profile.php?id=100095260726945">
              <p>• وزارة الأوقاف والشؤون الدينية - غزة</p>
              </Link>

<br></br>
              <Link href="https://www.facebook.com/GLUNION">
              <p>• اتحاد حياة غزة</p>
              </Link>
<br></br>
             < Link href="https://www.facebook.com/GLUNION">
              <p>• ائتلاف مآذن</p>
              </Link>
              
              
            </div>
          </div>
          
          <div className="flex gap-4">
            <a href="https://www.facebook.com/profile.php?id=61575376809558" className="p-2 bg-emerald-800 rounded-full hover:bg-emerald-600 transition-colors"><FaFacebook size={20}/></a>
            <a href="https://www.facebook.com/profile.php?id=61575376809558" className="p-2 bg-emerald-800 rounded-full hover:bg-emerald-600 transition-colors"><FaTelegram size={20}/></a>
            <a href="https://www.facebook.com/profile.php?id=61575376809558" className="p-2 bg-emerald-800 rounded-full hover:bg-emerald-600 transition-colors"><FaYoutube size={20}/></a>
          </div>
        </div>
        
      </div>

      <div className="max-w-[1280px] mx-auto px-6 mt-12 pt-8 border-t border-emerald-800 text-center text-emerald-300 text-sm">
        <p>جميع الحقوق محفوظة لبرنامج على بصيرة © 2026</p>
      </div>
    </footer>
  );
};

export default Footer;
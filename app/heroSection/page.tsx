import Link from 'next/dist/client/link';
import React from 'react';

const HeroSection = () => {
  const socialLinks = [
    { icon: '/images/alabaseera_logo.png', url: 'https://www.facebook.com/profile.php?id=61575376809558' },
    { icon: '/images/awqafgaza.png', url: 'https://www.facebook.com/profile.php?id=100095260726945' },
    { icon: '/images/haiagaza.png', url: 'https://www.facebook.com/GLUNION' },
    { icon: '/images/maaden1.jpeg', url: 'https://www.facebook.com/GLUNION' },
  ];

  return (
    <section className="relative h-screen w-full flex items-center overflow-hidden">
      {/* الصورة والخلفية */}
      <div 
        className="absolute inset-0 bg-cover bg-center blur-[8px] scale-[1.1] z-0"
        style={{ backgroundImage: "url('/images/image1.jpg')" }} 
      />
      <div className="absolute inset-0 bg-emerald-900/10 z-10" />

      {/* حاوية الأيقونات المعدلة للتجاوب */}
      {/* على الموبايل: تصبح صفاً في الأسفل. على الشاشات الكبيرة: عمود في اليسار */}
      <div className="absolute left-4 md:left-10 bottom-6 md:bottom-10 z-30 flex md:flex-col flex-row gap-3 md:gap-4">
        {socialLinks.map((item, index) => (
          <a 
            key={index} 
            href={item.url} 
            target="_blank" 
            rel="noopener noreferrer"
            // تم تغيير w-15 غير الموجود إلى w-12 (موبايل) و w-16 (للشاشات الكبيرة)
            className="w-10 h-10 md:w-16 md:h-16 flex items-center justify-center rounded-full bg-white/90 backdrop-blur-md border border-white/30 transition-all duration-300 hover:scale-110 shadow-lg overflow-hidden"
          >
            <img 
              src={item.icon} 
              alt="Social Icon" 
              className="w-full h-full object-cover" 
            />
          </a>
        ))}
      </div>

      {/* المحتوى الرئيسي */}
      <div className="relative z-20 w-full max-w-[1280px] mx-auto px-6 md:px-10 text-white mt-10 md:mt-0">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">على بصيرة</h1>
        <p className="text-base md:text-xl max-w-2xl leading-relaxed mb-8 text-gray-100">
          برنامج علمي تأسيسي، جاء استجابة للحاجة الملحة في واقع ما بعد حرب الإبادة، 
          بهدف الإسهام في بناء الشخصية الإسلامية الواعية، من خلال ترسيخ العقيدة الصحيحة، 
          وتعزيز الفقه الإسلامي، وتنمية الوعي بالقضية الفلسطينية.
        </p>
       
        <Link
        href="/about">
          <button className="bg-emerald-800 hover:bg-[#137756] text-white px-8 py-3 rounded-full font-bold shadow-lg transition-all duration-300">
         من نحن ؟
        </button>
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;
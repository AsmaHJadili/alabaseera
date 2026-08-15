import Link from 'next/link';
import React from 'react';
import { BookOpen, Calendar, MapPin, Sparkles, ArrowLeft, Target, Eye } from 'lucide-react';
import Statistics from '../statistics/page';

const HeroSection = () => {
  const socialLinks = [
    { icon: '/images/alabaseera_logo.png', url: 'https://www.facebook.com/profile.php?id=61575376809558' },
    { icon: '/images/awqafgaza.png', url: 'https://www.facebook.com/profile.php?id=100095260726945' },
    { icon: '/images/haiagaza.png', url: 'https://www.facebook.com/GLUNION' },
    { icon: '/images/maaden1.jpeg', url: 'https://www.facebook.com/GLUNION' },
  ];

  // بيانات المسارات السريعة للقسم الثاني
  const featuredTracks = [
    { title: "مساق العقيدة", desc: "ترسيخ أركان الإيمان وتصحيح المفاهيم العقدية.", path: "/courses" },
    { title: "مساق الفقه", desc: "فهم الأحكام العملية المتعلقة بالعبادات والمعاملات.", path: "/courses" },
    { title: "مساق القضية الفلسطينية", desc: "ربط الشباب بجذور قضيتهم المركزية وأبعادها.", path: "/courses" },
    { title: "مساق خلق المسلم", desc: "غرس الآداب النبوية والأخلاق الحميدة.", path: "/courses" },
  ];

  // بيانات الأنشطة المختصرة للقسم الثالث
  const recentActivities = [
    { title: "لقاء تعليمي: شرح أحكام الطهارة", date: "الخميس، 20 أغسطس 2026", category: "لقاءات تعليمية" },
    { title: "نشاط لاصفي: مسابقة حافظ العصر", date: "السبت، 29 أغسطس 2026", category: "الأنشطة" },
    { title: "اختبار تقييمي لمساق العقيدة", date: "من 1 إلى 3 سبتمبر 2026", category: "الاختبارات" },
  ];

  // بيانات إحصائية سريعة للقسم الرابع
  const stats = [
    { number: "+1,500", label: "طالب وطالبة مستفيدون" },
    { number: "4", label: "مسارات علمية مركزية" },
    { number: "+20", label: "لقاءً وفعالية علمية" },
    { number: "100%", label: "منهجية أصيلة وموثوقة" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#FDFBF7] text-[#2D3748]">
      
      {/* 1. القسم الرئيسي (Hero Section) */}
      <section className="relative h-screen w-full flex items-center overflow-hidden">
        {/* الصورة وخلفية تمويه هادئة */}
        <div 
          className="absolute inset-0 bg-cover bg-center blur-[6px] scale-[1.05] z-0 opacity-40"
          style={{ backgroundImage: "url('/images/image1.jpg')" }} 
        />
        
        {/* طبقة تلوين ناعمة ومضيئة تتماشى مع التصميم الفاتح */}
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/70 via-emerald-900/50 to-emerald-950/60 z-10" />

        {/* حاوية الأيقونات المتجاوبة */}
        <div className="absolute left-4 md:left-10 bottom-6 md:bottom-10 z-30 flex md:flex-col flex-row gap-3 md:gap-4 mb-15">
          {socialLinks.map((item, index) => (
            <a 
              key={index} 
              href={item.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 md:w-14 md:h-14 flex items-center justify-center rounded-full bg-white/90 backdrop-blur-md border border-white/40 transition-all duration-300 hover:scale-110 shadow-lg overflow-hidden"
            >
              <img 
                src={item.icon} 
                alt="Social Icon" 
                className="w-full h-full object-cover" 
              />
            </a>
          ))}
        </div>

        {/* المحتوى الرئيسي للقسم */}
        <div className="relative z-25 w-full max-w-[1280px] mx-auto px-6 md:px-10 text-white">
          <span className="inline-block bg-emerald-700/80 text-emerald-100 text-sm font-semibold px-4 py-1.5 rounded-full border border-emerald-600 mb-6 shadow-sm">
            منصة علمية وتأسيسية
          </span>
          
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-white drop-shadow-sm">
            على بصيرة
          </h1>

          <p className="text-base md:text-xl max-w-2xl leading-relaxed mb-8 text-emerald-50/95">
            برنامج علمي تأسيسي، جاء استجابة للحاجة الملحة في واقع ما بعد حرب الإبادة، 
            بهدف الإسهام في بناء الشخصية الإسلامية الواعية، من خلال ترسيخ العقيدة الصحيحة، 
            وتعزيز الفقه الإسلامي، وتنمية الوعي بالقضية الفلسطينية.
          </p>
         
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/about">
              <button className="bg-emerald-800 hover:bg-emerald-900 text-white px-8 py-3.5 rounded-xl font-bold shadow-md transition-all duration-300 border border-emerald-700">
                تعرف على البرنامج
              </button>
            </Link>

            <Link href="/visits">
              <button className="bg-[#D4AF37] hover:bg-[#c4a133] text-emerald-950 px-8 py-3.5 rounded-xl font-bold shadow-md transition-all duration-300">
                استكشف المحتوى
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. القسم الإضافي الأول: نظرة سريعة على المسارات العلمية */}
      <section className="py-20 px-6 max-w-6xl mx-auto w-full">
        <div className="text-center mb-12 space-y-3">
          <span className="text-xs  font-semibold px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-100">
            برامجنا الدراسية
          </span>
          <h2 className="text-3xl mt-8 font-bold text-emerald-900">المسارات العلمية المركزية</h2>
          <p className="text-gray-600 mt-4 max-w-lg mx-auto">
            مناهج مصممة بعناية لبناء طالب العلم شرعياً وفكرياً ووجدانياً.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredTracks.map((track, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm hover:shadow-md transition text-right flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-700 mb-4">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-emerald-900 mb-2">{track.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{track.desc}</p>
              </div>
              <Link href={track.path} className="inline-flex items-center gap-1 text-emerald-800 font-bold text-sm hover:text-emerald-950">
                <span>التفاصيل</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>
      <Statistics/>
      {/* 3. القسم الإضافي الثاني: إحصائيات المنصة */}
      {/* <section className="py-16 px-6 bg-emerald-50/50 border-y border-emerald-100/60">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, idx) => (
            <div key={idx} className="space-y-2">
              <h4 className="text-3xl md:text-4xl font-bold text-emerald-900">{stat.number}</h4>
              <p className="text-gray-600 text-sm md:text-base font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </section> */}

      {/* 4. القسم الإضافي الثالث: الأنشطة والفعاليات القادمة */}
      {/* <section className="py-20 px-6 max-w-6xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 text-right gap-4">
          <div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-100">
              جدول المواعيد
            </span>
            <h2 className="text-3xl font-bold text-emerald-900 mt-2">أبرز الأنشطة والفعاليات القادمة</h2>
          </div>
          <Link href="/visits" className="text-emerald-800 font-bold hover:text-emerald-950 inline-flex items-center gap-1">
            <span>عرض كل الأنشطة</span>
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentActivities.map((act, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-sm text-right space-y-4">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800">
                {act.category}
              </span>
              <h3 className="text-xl font-bold text-emerald-900">{act.title}</h3>
              <div className="flex items-center gap-2 text-sm text-gray-600 justify-end">
                <span>{act.date}</span>
                <Calendar className="w-4 h-4 text-emerald-700" />
              </div>
            </div>
          ))}
        </div>
      </section> */}

      {/* 5. القسم الإضافي الرابع: رسالة الأمل ودعوة للانضمام */}
      <section className="py-16 px-6 text-center max-w-4xl mx-auto w-full mb-16">
        <div className="bg-gradient-to-r from-emerald-800 to-emerald-900 text-white p-10 md:p-14 rounded-2xl shadow-lg space-y-6">
          <h2 className="text-2xl md:text-4xl font-bold">ابدأ رحلتك المعرفية اليوم معنا</h2>
          <p className="text-emerald-100/90 max-w-lg mx-auto leading-relaxed">
            انضم إلى آلاف الطلاب والباحثين عن العلم الشرعي الأصيل والوعي الفكري الرصين.
          </p>
          <div className="pt-2">
            <Link
              href="/about"
              className="inline-block bg-[#D4AF37] text-emerald-950 font-bold px-8 py-3.5 rounded-xl shadow hover:bg-[#c4a133] transition duration-300"
            >
              انضم إلينا الآن
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HeroSection;
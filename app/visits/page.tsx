"use client";
import React from 'react';
import { motion } from 'framer-motion';

const Visit = () => {
  return (
    <section className="pt-32 pb-20 bg-gray-50">
      <div className="max-w-[1280px] mx-auto px-6">
        <h2 className="text-4xl font-bold text-emerald-900 mb-12 text-center">الزيارة الأخيرة</h2>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-2 gap-10 bg-white p-6 rounded-3xl shadow-xl border border-emerald-100"
        >
          {/* جانب الفيديو */}
          <div className="relative rounded-2xl overflow-hidden shadow-lg h-full min-h-[300px] bg-black">
            <video 
              className="w-full h-full object-cover"
              controls
              // هنا المسار الصحيح لصورة الغلاف (تأكد من وجود الصورة في public/images/)
              poster="/images/visits/alabaseeracircle.jpeg" 
            >
              <source src="/videos/visit.mp4" type="video/mp4" />
              متصفحك لا يدعم تشغيل الفيديو.
            </video>
          </div>

          {/* جانب النص والتفاصيل */}
          <div className="flex flex-col justify-center gap-4">
            <span className="text-emerald-600 font-semibold bg-emerald-100 w-fit px-4 py-1 rounded-full text-sm">
              التاريخ: 29 يونيو 2026 - الاثنين
            </span>
            <h3 className="text-3xl font-bold text-emerald-900">
              زيارة إدارة البرنامج خلال جولة تفقدية شعبة الطالبات | المنطقة الوسطى
            </h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              في إطار متابعة سير العمل في برامجنا، قمنا بزيارة ميدانية لمقر الوسطى للاطلاع على أداء الطلاب 
              والكادر التعليمي. شهدت الزيارة نقاشات مثمرة حول تطوير المناهج وتحسين البيئة التعليمية.
            </p>
            
            {/* معرض صور مصغر تحت النص */}
            <div className="flex gap-4 mt-4">
              {['/images/visits/visit1.jpeg', '/images/visits/visit2.jpeg', '/images/visits/visit3.jpeg'].map((img, i) => (
                <img 
                  key={i} 
                  src={img} 
                  alt={`صورة ${i+1}`} 
                  className="w-20 h-20 rounded-xl object-cover border-2 border-white shadow-md hover:scale-105 transition-transform cursor-pointer" 
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Visit;
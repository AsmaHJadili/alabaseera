"use client";
import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    // إضافة min-h-screen لضمان امتداد القسم، وتغيير py-20 لـ py-10 إذا كنت تريد تقليل المساحة العلوية
   <section className="min-h-[calc(120vh-80px)] py-10 bg-white flex items-center"> 
      <div className="max-w-[1280px] mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
        
        {/* جانب النص */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1"
        >
          <h2 className="text-4xl font-bold text-emerald-900 mb-6 border-r-4 border-emerald-600 pr-4">
            من نحن؟
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            برنامج علمي تأسيسي، جاء استجابة للحاجة الملحة في واقع ما بعد حرب الإبادة، بهدف الإسهام في بناء الشخصية الإسلامية الواعية، من خلال ترسيخ العقيدة الصحيحة، وتعزيز الفقه الإسلامي، وتنمية الوعي بالقضية الفلسطينية، والارتقاء بالأخلاق والقيم الإسلامية؛ بما يسهم في إعداد جيل أكثر وعيا بدينه، وأقدر على فهم واقعه، والقيام بمسؤوليته تجاه قضيته.
            <br /><br />
            ويقوم المشروع على شراكة تكاملية بين وزارة الأوقاف والشؤون الدينية - غزة، واتحاد حياة غزة، وائتلاف مآذن بما يعزز توحيد الجهود العلمية والدعوية.
          </p>
          <button className="text-emerald-700 font-bold border-b-2 border-emerald-600 hover:text-emerald-900 transition-colors">
            اقرأ المزيد عن رؤيتنا →
          </button>
        </motion.div>

        {/* جانب الصورة */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 w-full"
        >
          <img 
            src="/images/visits/visit3.jpeg" 
            alt="فريق العمل" 
            className="rounded-3xl shadow-2xl w-full h-auto max-h-[500px] object-cover"
          />
        </motion.div>
        
      </div>
    </section>
  );
};

export default About;
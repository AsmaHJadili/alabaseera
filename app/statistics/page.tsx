"use client";
import React from 'react';
import CountUp from 'react-countup';
import { motion } from 'framer-motion';

const Statistics = () => {
  const stats = [
    { label: 'طالب وطالبة على مستوى قطاع غزة', value: 1200 },
    { label: 'مقرات العمل (غزة، الوسطى، خانيونس)', value: 3 },
    { label: 'مدرس وقائم على البرنامج', value: 30 },
  ];

  return (
    <section className="py-20 bg-white max-auto">
      {/* تأكد من إضافة grid-cols-1 md:grid-cols-3 هنا */}
      <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 md:grid-cols-3  gap-10 text-center">
        {stats.map((stat, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="p-8 rounded-3xl border border-emerald-50 bg-emerald-50/30 hover:shadow-lg transition-all"
          >
            <h3 className="text-5xl font-bold text-emerald-900 mb-2">
              <CountUp end={stat.value} duration={3} enableScrollSpy scrollSpyOnce />
            </h3>
            <p className="text-emerald-800/70 font-medium">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Statistics;
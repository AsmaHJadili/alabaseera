"use client";
// import React from 'react';
import { motion } from "framer-motion";
import CountUp from "react-countup";


export default function ClubCard() {
    const clubs = [
        {label : 'اللجنة العلمية ' , value : 20 , src : "/alabaseera/public/images/hero_image.jpeg"  , },
        {label : 'اللجنة الإجتماعية ' ,value : 20 , src : "/alabaseera/public/images/hero_image.jpeg"},
        {label : 'اللجنة الإعلامية ' ,value : 20 , src : "/alabaseera/public/images/hero_image.jpeg"},
        {label : 'لجنة المواهب' ,value : 20 , src : "/alabaseera/public/images/hero_image.jpeg"}
    ]
    return(
<section className="pt-60 pb-20 bg-gray-50">
      {/* تأكد من إضافة grid-cols-1 md:grid-cols-3 هنا */}
      <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
        {clubs.map((club, index) => (
           
            // <img src={}/>
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="p-8 rounded-3xl border border-emerald-50 bg-emerald-50/30 hover:shadow-lg transition-all"
          >
            <h3 className="text-5xl font-bold text-emerald-900 mb-2">
              <CountUp end={club.value} duration={3} enableScrollSpy scrollSpyOnce />
            </h3>
            <p className="text-emerald-800/70 font-medium">{club.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
    );
}
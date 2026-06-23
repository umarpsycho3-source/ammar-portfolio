"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const reasons = [
    "Creative Concepts",
    "Unique Brand Identity Designs",
    "Client-focused Communication",
    "Professional Quality",
    "Fast Delivery",
    "Attention to Detail"
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto text-center mb-16"
      >
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">About Me</h1>
        <p className="text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Hi, I’m Ammar, a Creative Graphic Designer passionate about transforming ideas into meaningful visual experiences.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="aspect-[4/5] bg-neutral-200 dark:bg-neutral-800 rounded-3xl overflow-hidden relative shadow-2xl">
            <img src="/Profile/profile.jpg" alt="Ammar" className="w-full h-full object-cover" />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="space-y-12"
        >
          <div>
            <h2 className="font-display text-2xl font-bold mb-4">My Story</h2>
            <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
              I specialize in logo design, branding, posters, banners, and social media creatives. Every project is crafted with purpose, ensuring designs not only look visually appealing but also communicate effectively and strengthen brand identity.
            </p>
            <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
              With strong hands-on experience as a Graphic Designer at Orizon Shop (Ulapane), I have developed a keen eye for what works in the real world, translating client needs into compelling visuals.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold mb-6">Experience & Education</h2>
            <div className="space-y-6 border-l-2 border-neutral-200 dark:border-neutral-800 pl-6 ml-3">
              <div className="relative">
                <span className="absolute -left-[35px] top-1 w-4 h-4 rounded-full bg-blue-600 border-4 border-white dark:border-neutral-950"></span>
                <h3 className="font-bold text-lg">Graphic Designer</h3>
                <p className="text-sm text-neutral-500 mb-2">Orizon Shop, Ulapane • Dec 2024 - July 2025</p>
                <p className="text-neutral-600 dark:text-neutral-400 text-sm">Created posters, banners, and social media creatives. Designed local shop advertisements and promotional materials.</p>
              </div>
              
              <div className="relative">
                <span className="absolute -left-[35px] top-1 w-4 h-4 rounded-full bg-neutral-300 dark:bg-neutral-700 border-4 border-white dark:border-neutral-950"></span>
                <h3 className="font-bold text-lg">Certificate in Graphic Design</h3>
                <p className="text-sm text-neutral-500 mb-2">American IT Campus Gampola</p>
              </div>

              <div className="relative">
                <span className="absolute -left-[35px] top-1 w-4 h-4 rounded-full bg-neutral-300 dark:bg-neutral-700 border-4 border-white dark:border-neutral-950"></span>
                <h3 className="font-bold text-lg">Advanced Diploma in Advertising & Multimedia</h3>
                <p className="text-sm text-neutral-500 mb-2">NIBM Kandy</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold mb-6">Why Choose Me?</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {reasons.map((reason, index) => (
                <li key={index} className="flex items-center gap-3 text-neutral-700 dark:text-neutral-300">
                  <CheckCircle2 className="text-blue-600 w-5 h-5 flex-shrink-0" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>

        </motion.div>
      </div>
    </div>
  );
}

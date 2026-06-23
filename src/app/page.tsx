"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center">
      {/* Hero Section */}
      <section className="w-full relative py-20 lg:py-32 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-100 via-white to-white dark:from-blue-900/20 dark:via-neutral-950 dark:to-neutral-950"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-32 h-32 md:w-40 md:h-40 mx-auto mb-8 rounded-full overflow-hidden border-4 border-white dark:border-neutral-900 shadow-xl bg-neutral-200 dark:bg-neutral-800"
          >
            <img src="/Profile/profile.jpg" alt="Ammar" className="w-full h-full object-cover" />
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight mb-6"
          >
            Transforming Ideas into <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Meaningful Visual Experiences</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl sm:text-2xl text-neutral-600 dark:text-neutral-400 mb-8 max-w-3xl mx-auto"
          >
            Ammar – Creative Graphic Designer
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4 text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-10"
          >
            <span className="px-3 py-1 bg-neutral-100 dark:bg-neutral-900 rounded-full">Logo Design</span>
            <span className="px-3 py-1 bg-neutral-100 dark:bg-neutral-900 rounded-full">Brand Identity</span>
            <span className="px-3 py-1 bg-neutral-100 dark:bg-neutral-900 rounded-full">Posters</span>
            <span className="px-3 py-1 bg-neutral-100 dark:bg-neutral-900 rounded-full">Social Media Creatives</span>
            <span className="px-3 py-1 bg-neutral-100 dark:bg-neutral-900 rounded-full">Banner Design</span>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-4"
          >
            <Link href="/projects" className="px-8 py-3 w-full sm:w-auto rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20">
              View Projects <ArrowRight size={18} />
            </Link>
            <a href="https://wa.me/94786863549" target="_blank" rel="noopener noreferrer" className="px-8 py-3 w-full sm:w-auto rounded-full bg-green-500 text-white font-medium hover:bg-green-600 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-green-500/20">
              <MessageCircle size={18} /> Hire Me / WhatsApp
            </a>
            <a href="/cv/cv.pdf" download className="px-8 py-3 w-full sm:w-auto rounded-full border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 font-medium hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors flex items-center justify-center gap-2">
              Download CV
            </a>
          </motion.div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="w-full py-16 bg-neutral-50 dark:bg-neutral-900/50 border-y border-neutral-200 dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
              <div className="text-4xl font-display font-bold text-blue-600 mb-2">1+</div>
              <div className="text-sm font-medium text-neutral-600 dark:text-neutral-400">Year Experience</div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
              <div className="text-4xl font-display font-bold text-blue-600 mb-2">20+</div>
              <div className="text-sm font-medium text-neutral-600 dark:text-neutral-400">Satisfied Clients</div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <div className="text-4xl font-display font-bold text-blue-600 mb-2">30+</div>
              <div className="text-sm font-medium text-neutral-600 dark:text-neutral-400">Completed Works</div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
              <div className="text-4xl font-display font-bold text-blue-600 mb-2">100%</div>
              <div className="text-sm font-medium text-neutral-600 dark:text-neutral-400">Professional Quality</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Portfolio Highlights Placeholder */}
      <section className="w-full py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Featured Work</h2>
              <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl">A selection of my recent graphic design projects, showcasing brand identity and creative visual storytelling.</p>
            </div>
            <Link href="/projects" className="hidden sm:flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors">
              View All <ArrowRight size={18} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <motion.div 
                key={item}
                whileHover={{ y: -10 }}
                className="group relative aspect-[4/3] rounded-2xl bg-neutral-200 dark:bg-neutral-800 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-20">
                  <h3 className="text-white font-bold text-xl mb-1">Project Name</h3>
                  <p className="text-neutral-300 text-sm">Brand Identity</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 sm:hidden flex justify-center">
             <Link href="/projects" className="flex items-center gap-2 px-6 py-3 border border-neutral-200 dark:border-neutral-800 rounded-full hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors font-medium">
              View All Projects
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import { PenTool, Layout, Image as ImageIcon, MonitorSmartphone, Megaphone, Target } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Logo Design",
      description: "Custom, memorable logos that capture the essence of your brand.",
      icon: <PenTool className="w-8 h-8 text-blue-600 mb-4" />,
      features: ["Multiple Concepts", "Source Files", "Vector Format", "Color Variations"]
    },
    {
      title: "Brand Identity Design",
      description: "Comprehensive branding packages to maintain consistency across all channels.",
      icon: <Target className="w-8 h-8 text-blue-600 mb-4" />,
      features: ["Logo Usage Guidelines", "Color Palette", "Typography", "Brand Book"]
    },
    {
      title: "Social Media Creatives",
      description: "Engaging posts and banners optimized for platforms like Instagram and Facebook.",
      icon: <MonitorSmartphone className="w-8 h-8 text-blue-600 mb-4" />,
      features: ["Post Layouts", "Story Designs", "Carousel Posts", "Profile Banners"]
    },
    {
      title: "Poster Design",
      description: "Eye-catching posters for events, promotions, and marketing campaigns.",
      icon: <Layout className="w-8 h-8 text-blue-600 mb-4" />,
      features: ["Print-Ready Files", "High Resolution", "Custom Typography", "Creative Layouts"]
    },
    {
      title: "Banner Design",
      description: "Striking banners for websites, physical stores, and digital advertising.",
      icon: <ImageIcon className="w-8 h-8 text-blue-600 mb-4" />,
      features: ["Web Banners", "Roll-up Banners", "Billboards", "Digital Ads"]
    },
    {
      title: "Business Branding",
      description: "End-to-end design solutions for new or rebranding businesses.",
      icon: <Megaphone className="w-8 h-8 text-blue-600 mb-4" />,
      features: ["Business Cards", "Letterheads", "Envelopes", "Flyers"]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-neutral-50 dark:bg-neutral-950">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto text-center mb-16"
      >
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">My Services</h1>
        <p className="text-xl text-neutral-600 dark:text-neutral-400">
          Professional graphic design services tailored to elevate your brand.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-8 hover:shadow-xl transition-shadow"
          >
            {service.icon}
            <h3 className="font-display text-xl font-bold mb-3">{service.title}</h3>
            <p className="text-neutral-600 dark:text-neutral-400 mb-6 min-h-[60px]">
              {service.description}
            </p>
            
            <h4 className="font-semibold text-sm mb-3 uppercase tracking-wider text-neutral-500">Includes</h4>
            <ul className="space-y-2">
              {service.features.map((feature, fIndex) => (
                <li key={fIndex} className="text-sm flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div>
                  {feature}
                </li>
              ))}
            </ul>
            
            <div className="mt-8 pt-6 border-t border-neutral-100 dark:border-neutral-800">
               <a href="https://wa.me/94786863549" className="text-blue-600 font-medium hover:text-blue-700 flex items-center gap-2 transition-colors">
                 Inquire via WhatsApp
               </a>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

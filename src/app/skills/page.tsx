"use client";

import { motion } from "framer-motion";

export default function Skills() {
  const mainSkills = [
    "Logo Design", "Brand Identity Design", "Poster Design", "Banner Design",
    "Social Media Design", "Typography", "Print Design", "Packaging Design",
    "UI Design Basics", "Creative Direction", "Brand Strategy", "Illustration Basics",
    "Photo Manipulation", "Color Theory", "Layout Design", "Visual Storytelling",
    "Marketing Design", "Design Psychology"
  ];

  const softwareSkills = [
    { name: "Adobe Photoshop", level: 90 },
    { name: "Adobe Illustrator", level: 85 },
    { name: "Adobe InDesign", level: 70 },
    { name: "Canva Pro", level: 95 },
    { name: "Figma", level: 75 },
    { name: "CorelDRAW", level: 65 }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto text-center mb-16"
      >
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">My Skills</h1>
        <p className="text-xl text-neutral-600 dark:text-neutral-400">
          A comprehensive toolkit tailored to deliver exceptional graphic design solutions.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="font-display text-2xl font-bold mb-8">Software Expertise</h2>
          <div className="space-y-6">
            {softwareSkills.map((skill, index) => (
              <div key={index}>
                <div className="flex justify-between mb-2">
                  <span className="font-medium">{skill.name}</span>
                  <span className="text-neutral-500">{skill.level}%</span>
                </div>
                <div className="w-full bg-neutral-200 dark:bg-neutral-800 rounded-full h-2.5">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="bg-blue-600 h-2.5 rounded-full"
                  ></motion.div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h2 className="font-display text-2xl font-bold mb-8">Professional Skills</h2>
          <div className="flex flex-wrap gap-3">
            {mainSkills.map((skill, index) => (
              <span 
                key={index} 
                className="px-4 py-2 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-full text-sm font-medium hover:border-blue-500 dark:hover:border-blue-500 transition-colors cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

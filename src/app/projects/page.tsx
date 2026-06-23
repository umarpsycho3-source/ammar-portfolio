import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ArrowRight } from "lucide-react";

export default async function Projects() {
  const projects = await prisma.project.findMany({
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">Portfolio Projects</h1>
        <p className="text-xl text-neutral-600 dark:text-neutral-400">
          A showcase of my creative work spanning branding, logo design, and visual storytelling.
        </p>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-20 bg-neutral-50 dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800">
          <h2 className="text-2xl font-bold mb-4">New projects coming soon!</h2>
          <p className="text-neutral-500 mb-8">Currently adding the latest works to the portfolio.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Link key={project.id} href={`/projects/${project.id}`} className="group block">
              <div className="aspect-[4/3] rounded-2xl bg-neutral-200 dark:bg-neutral-800 overflow-hidden relative mb-4">
                {project.coverImage ? (
                  <img src={project.coverImage} alt={project.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-neutral-400">No Image</div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-xl mb-1 group-hover:text-blue-600 transition-colors">{project.title}</h3>
                  <p className="text-neutral-500 text-sm">{project.category}</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <ArrowRight size={16} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

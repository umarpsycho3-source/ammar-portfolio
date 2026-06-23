import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default async function ProjectDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const project = await prisma.project.findUnique({
    where: { id }
  });

  if (!project) {
    notFound();
  }

  // Parse JSON strings back to arrays
  const tools = project.tools ? project.tools.split(",").map(t => t.trim()) : [];
  const colors = project.colors ? project.colors.split(",").map(c => c.trim()) : [];
  const gallery = project.gallery ? JSON.parse(project.gallery) as string[] : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <Link href="/projects" className="inline-flex items-center gap-2 text-neutral-500 hover:text-blue-600 transition-colors font-medium mb-10">
        <ArrowLeft size={20} /> Back to Projects
      </Link>

      <div className="mb-12">
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">{project.title}</h1>
        <div className="flex flex-wrap gap-4 text-neutral-500">
          <span className="bg-neutral-100 dark:bg-neutral-900 px-3 py-1 rounded-full text-sm font-medium text-neutral-800 dark:text-neutral-200">
            {project.category}
          </span>
          {project.clientName && <span>Client: {project.clientName}</span>}
        </div>
      </div>

      {project.coverImage && (
        <div className="w-full aspect-video rounded-3xl overflow-hidden bg-neutral-200 dark:bg-neutral-800 mb-16">
          <img src={project.coverImage} alt={project.title} className="w-full h-full object-cover" />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 mb-20">
        <div className="lg:col-span-2 space-y-10">
          {project.goal && (
            <section>
              <h2 className="font-display text-2xl font-bold mb-4">Project Goal</h2>
              <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed text-lg">
                {project.goal}
              </p>
            </section>
          )}

          {project.description && (
            <section>
              <h2 className="font-display text-2xl font-bold mb-4">Design Description</h2>
              <div className="text-neutral-600 dark:text-neutral-400 leading-relaxed space-y-4 whitespace-pre-wrap">
                {project.description}
              </div>
            </section>
          )}

          {project.designStory && (
            <section>
              <h2 className="font-display text-2xl font-bold mb-4">Design Story & Process</h2>
              <div className="text-neutral-600 dark:text-neutral-400 leading-relaxed space-y-4 whitespace-pre-wrap">
                {project.designStory}
              </div>
            </section>
          )}
        </div>

        <div className="space-y-10">
          {tools.length > 0 && (
            <section className="bg-neutral-50 dark:bg-neutral-900 p-8 rounded-3xl">
              <h3 className="font-bold text-lg mb-4">Tools Used</h3>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool, index) => (
                  <span key={index} className="px-3 py-1 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg text-sm">
                    {tool}
                  </span>
                ))}
              </div>
            </section>
          )}

          {colors.length > 0 && (
            <section className="bg-neutral-50 dark:bg-neutral-900 p-8 rounded-3xl">
              <h3 className="font-bold text-lg mb-4">Color Palette</h3>
              <div className="flex flex-wrap gap-3">
                {colors.map((color, index) => (
                  <div key={index} className="flex flex-col items-center gap-2">
                    <div 
                      className="w-12 h-12 rounded-full border border-neutral-200 dark:border-neutral-700 shadow-sm"
                      style={{ backgroundColor: color }}
                    ></div>
                    <span className="text-xs uppercase font-medium text-neutral-500">{color}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Gallery Section */}
      {gallery.length > 0 && (
        <section>
          <h2 className="font-display text-2xl font-bold mb-8">Project Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {gallery.map((image, index) => (
              <div key={index} className="rounded-2xl overflow-hidden bg-neutral-200 dark:bg-neutral-800">
                <img src={image} alt={`Gallery image ${index + 1}`} className="w-full h-auto" />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

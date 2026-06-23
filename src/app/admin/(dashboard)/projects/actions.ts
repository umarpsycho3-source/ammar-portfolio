"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { put } from "@vercel/blob";

export async function deleteProject(formData: FormData) {
  const id = formData.get("id") as string;
  await prisma.project.delete({ where: { id } });
  revalidatePath("/admin/projects");
  revalidatePath("/projects");
}

export async function createProject(formData: FormData) {
  const title = formData.get("title") as string;
  const category = formData.get("category") as string;
  const goal = formData.get("goal") as string;
  const description = formData.get("description") as string;
  const designStory = formData.get("designStory") as string;
  const clientName = formData.get("clientName") as string;
  
  let coverImage = formData.get("coverImage") as string; // Fallback URL
  const file = formData.get("coverImageFile") as File;

  // Handle Vercel Blob upload
  if (file && file.size > 0) {
    const filename = Date.now() + '-' + file.name.replaceAll(' ', '_');
    const blob = await put(filename, file, { access: 'public' });
    coverImage = blob.url;
  }

  // Basic array strings (comma separated)
  const tools = formData.get("tools") as string;
  const colors = formData.get("colors") as string;

  await prisma.project.create({
    data: {
      title,
      category,
      goal,
      description,
      designStory,
      coverImage,
      clientName,
      tools,
      colors,
      gallery: "[]" // Default empty for now to keep it simple
    }
  });

  revalidatePath("/projects");
  redirect("/admin/projects");
}

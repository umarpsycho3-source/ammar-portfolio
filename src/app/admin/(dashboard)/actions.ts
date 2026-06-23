"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function updateLeadStatus(formData: FormData) {
  const id = formData.get("id") as string;
  const status = formData.get("status") as string;
  
  await prisma.lead.update({
    where: { id },
    data: { status }
  });
  
  revalidatePath("/admin");
}

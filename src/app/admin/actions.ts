"use server";

import { createSession, destroySession } from "@/lib/session";
import { redirect } from "next/navigation";

export async function loginAction(formData: FormData) {
  const email = formData.get("email");
  const password = formData.get("password");

  // Basic env-based auth for personal portfolio admin
  const adminEmail = process.env.ADMIN_EMAIL || "mohamedammar5490@gmail.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "ammar123";

  if (email === adminEmail && password === adminPassword) {
    await createSession("admin");
    redirect("/admin");
  } else {
    return { success: false, error: "Invalid credentials" };
  }
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login");
}

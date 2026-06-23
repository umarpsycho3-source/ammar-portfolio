"use client";

import { useState } from "react";
import { submitContact } from "@/app/actions";
import { MessageCircle, Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    
    const formData = new FormData(e.currentTarget);
    const result = await submitContact(formData);
    
    if (result.success) {
      setStatus("success");
      setMessage("Thank you! Your inquiry has been sent. I will get back to you shortly.");
      (e.target as HTMLFormElement).reset();
    } else {
      setStatus("error");
      setMessage(result.error || "Something went wrong.");
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">Let's Work Together</h1>
        <p className="text-xl text-neutral-600 dark:text-neutral-400">
          Ready to start your next creative project? Reach out through the form below or directly via WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-neutral-50 dark:bg-neutral-900 rounded-3xl p-8 border border-neutral-200 dark:border-neutral-800">
            <h3 className="font-bold text-xl mb-6">Contact Information</h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 flex-shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-500 mb-1">Phone / WhatsApp</p>
                  <p className="font-medium">+94 78 686 3549</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 flex-shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-500 mb-1">Email</p>
                  <p className="font-medium">mohamedammar5490@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 flex-shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-500 mb-1">Location</p>
                  <p className="font-medium">212/2 Nawalapitiya Road, Ulapane</p>
                  <p className="text-neutral-500 text-sm">Sri Lanka</p>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <a href="https://wa.me/94786863549" target="_blank" rel="noopener noreferrer" className="w-full py-4 rounded-xl bg-green-500 text-white font-medium hover:bg-green-600 transition-colors flex items-center justify-center gap-2">
                <MessageCircle size={20} /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          <form onSubmit={handleSubmit} className="bg-white dark:bg-neutral-950 p-8 sm:p-10 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-sm">
            <h2 className="font-display text-2xl font-bold mb-8">Send a Message</h2>
            
            {status === "success" && (
              <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800/30 rounded-xl">
                {message}
              </div>
            )}

            {status === "error" && (
              <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-800/30 rounded-xl">
                {message}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">Full Name *</label>
                <input required type="text" id="name" name="name" className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 focus:ring-2 focus:ring-blue-600 outline-none transition-all" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">Email Address *</label>
                <input required type="email" id="email" name="email" className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 focus:ring-2 focus:ring-blue-600 outline-none transition-all" placeholder="john@example.com" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium">Phone Number</label>
                <input type="tel" id="phone" name="phone" className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 focus:ring-2 focus:ring-blue-600 outline-none transition-all" placeholder="+1 234 567 890" />
              </div>
              <div className="space-y-2">
                <label htmlFor="budget" className="text-sm font-medium">Budget Range</label>
                <select id="budget" name="budget" className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 focus:ring-2 focus:ring-blue-600 outline-none transition-all text-neutral-700 dark:text-neutral-300">
                  <option value="">Select a range (Optional)</option>
                  <option value="Less than $100">&lt; $100</option>
                  <option value="$100 - $500">$100 - $500</option>
                  <option value="$500 - $1000">$500 - $1,000</option>
                  <option value="More than $1000">&gt; $1,000</option>
                </select>
              </div>
            </div>

            <div className="space-y-2 mb-6">
              <label htmlFor="projectType" className="text-sm font-medium">Project Type</label>
              <select id="projectType" name="projectType" className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 focus:ring-2 focus:ring-blue-600 outline-none transition-all text-neutral-700 dark:text-neutral-300">
                <option value="">Select a service (Optional)</option>
                <option value="Logo Design">Logo Design</option>
                <option value="Brand Identity">Brand Identity</option>
                <option value="Social Media">Social Media</option>
                <option value="Posters/Banners">Posters / Banners</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="space-y-2 mb-8">
              <label htmlFor="message" className="text-sm font-medium">Project Details *</label>
              <textarea required id="message" name="message" rows={5} className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 focus:ring-2 focus:ring-blue-600 outline-none transition-all resize-none" placeholder="Tell me about your project, goals, and timeline..."></textarea>
            </div>

            <button disabled={status === "loading"} type="submit" className="w-full py-4 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed">
              {status === "loading" ? "Sending..." : "Submit Request"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

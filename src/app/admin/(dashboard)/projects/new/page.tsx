"use client";

import { useState } from "react";
import { createProject } from "../actions";

export default function NewProject() {
  const [loading, setLoading] = useState(false);

  return (
    <div>
      <h1 className="font-display text-3xl font-bold mb-8">Add New Project</h1>
      
      <form action={createProject} onSubmit={() => setLoading(true)} className="bg-white dark:bg-neutral-900 rounded-3xl p-8 border border-neutral-200 dark:border-neutral-800 max-w-3xl">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Project Title *</label>
            <input required type="text" name="title" className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Category *</label>
            <select required name="category" className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800">
              <option value="Logo Design">Logo Design</option>
              <option value="Brand Identity">Brand Identity</option>
              <option value="Social Media">Social Media</option>
              <option value="Poster Design">Poster Design</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Client Name</label>
            <input type="text" name="clientName" className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Cover Image Upload</label>
            <input type="file" name="coverImageFile" accept="image/*" className="w-full px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800" />
            <p className="text-xs text-neutral-500">Upload an image file directly.</p>
          </div>
        </div>

        <div className="space-y-2 mb-6">
          <label className="text-sm font-medium">Or Cover Image URL</label>
          <input type="url" name="coverImage" className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800" placeholder="https://..." />
        </div>

        <div className="space-y-2 mb-6">
          <label className="text-sm font-medium">Project Goal</label>
          <textarea name="goal" rows={3} className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800"></textarea>
        </div>

        <div className="space-y-2 mb-6">
          <label className="text-sm font-medium">Description</label>
          <textarea name="description" rows={5} className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800"></textarea>
        </div>

        <div className="space-y-2 mb-6">
          <label className="text-sm font-medium">Design Story & Process</label>
          <textarea name="designStory" rows={4} className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800"></textarea>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="space-y-2">
            <label className="text-sm font-medium">Tools Used (comma separated)</label>
            <input type="text" name="tools" placeholder="Photoshop, Illustrator" className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Color Palette (comma hex codes)</label>
            <input type="text" name="colors" placeholder="#FF0000, #00FF00" className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800" />
          </div>
        </div>

        <button disabled={loading} type="submit" className="w-full py-4 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors disabled:opacity-70">
          {loading ? "Saving Project..." : "Save Project"}
        </button>
      </form>
    </div>
  );
}

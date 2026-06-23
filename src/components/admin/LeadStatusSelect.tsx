"use client";

import { useTransition } from "react";
import { updateLeadStatus } from "@/app/admin/(dashboard)/actions";

export function LeadStatusSelect({ leadId, currentStatus }: { leadId: string, currentStatus: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <form action={updateLeadStatus}>
      <input type="hidden" name="id" value={leadId} />
      <select 
        name="status" 
        defaultValue={currentStatus || "New"} 
        onChange={(e) => {
          const form = e.target.form;
          if (form) {
             startTransition(() => {
                form.requestSubmit();
             });
          }
        }}
        disabled={isPending}
        className={`text-xs font-medium px-3 py-1 rounded-full outline-none border cursor-pointer transition-opacity ${isPending ? 'opacity-50' : ''} ${
          currentStatus === 'Completed' ? 'bg-green-50 text-green-700 border-green-200' : 
          currentStatus === 'Contacted' ? 'bg-amber-50 text-amber-700 border-amber-200' : 
          'bg-blue-50 text-blue-700 border-blue-200'
        }`}
      >
        <option value="New">New</option>
        <option value="Contacted">Contacted</option>
        <option value="Completed">Completed</option>
      </select>
    </form>
  );
}

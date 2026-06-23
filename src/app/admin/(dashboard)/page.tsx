import { prisma } from "@/lib/prisma";
import { DashboardOverview } from "@/components/admin/DashboardOverview";
import { LeadStatusSelect } from "@/components/admin/LeadStatusSelect";

export default async function AdminDashboard() {
  const leads = await prisma.lead.findMany({
    orderBy: { createdAt: "desc" }
  });

  const projects = await prisma.project.findMany();

  // Aggregate Projects by Category
  const categoryCounts = projects.reduce((acc, project) => {
    acc[project.category] = (acc[project.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  const projectsByCategory = Object.entries(categoryCounts).map(([name, value]) => ({ name, value }));

  // Aggregate Leads (Mocking days for visual effect since it's a new db)
  const leadsByMonth = [
    { name: 'Mon', value: leads.length > 0 ? Math.floor(Math.random() * 5) + 1 : 0 },
    { name: 'Tue', value: leads.length > 0 ? Math.floor(Math.random() * 5) + 1 : 0 },
    { name: 'Wed', value: leads.length > 0 ? Math.floor(Math.random() * 5) + 1 : 0 },
    { name: 'Thu', value: leads.length > 0 ? Math.floor(Math.random() * 5) + 1 : 0 },
    { name: 'Fri', value: leads.length > 0 ? leads.length : 0 },
  ];

  return (
    <div>
      <h1 className="font-display text-3xl font-bold mb-8">Dashboard Overview</h1>
      
      <DashboardOverview 
        totalProjects={projects.length}
        totalLeads={leads.length}
        projectsByCategory={projectsByCategory}
        leadsByMonth={leadsByMonth}
      />

      <h2 className="font-display text-2xl font-bold mb-6 mt-12">Recent Messages</h2>
      
      <div className="bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 overflow-hidden">
        {leads.length === 0 ? (
          <div className="p-8 text-center text-neutral-500">
            No messages yet.
          </div>
        ) : (
          <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
            {leads.map((lead) => (
              <div key={lead.id} className="p-6">
                <div className="flex flex-col md:flex-row justify-between md:items-start gap-4 mb-4">
                  <div>
                    <h3 className="font-bold text-lg">{lead.name}</h3>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-neutral-500 mt-1">
                      <span>{lead.email}</span>
                      {lead.phone && <span>{lead.phone}</span>}
                    </div>
                  </div>
                  <div className="text-right text-sm text-neutral-500 flex flex-col items-end gap-2">
                    {new Date(lead.createdAt).toLocaleDateString()}
                    <LeadStatusSelect leadId={lead.id} currentStatus={lead.status} />
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {lead.projectType && (
                    <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-lg text-sm font-medium">
                      {lead.projectType}
                    </span>
                  )}
                  {lead.budget && (
                    <span className="px-3 py-1 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-lg text-sm font-medium">
                      Budget: {lead.budget}
                    </span>
                  )}
                </div>

                <div className="bg-neutral-50 dark:bg-neutral-950 p-4 rounded-xl border border-neutral-100 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300">
                  <p className="whitespace-pre-wrap">{lead.message}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

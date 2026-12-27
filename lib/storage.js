export const STORAGE_KEY = 'taskboard-data-v1';
export const THEME_KEY = 'taskboard-theme';
export const starterData = {
  projects: [
    { id: 'p1', name: 'Website Redesign', description: 'Refresh the company website and improve the user experience.', color: 'violet', createdAt: '2026-12-01' },
    { id: 'p2', name: 'Mobile App Launch', description: 'Prepare the first release of the mobile application.', color: 'blue', createdAt: '2026-12-03' },
    { id: 'p3', name: 'Marketing Campaign', description: 'Plan and publish the next product campaign.', color: 'orange', createdAt: '2026-12-05' }
  ],
  tasks: [
    { id: 't1', projectId: 'p1', title: 'Create homepage wireframe', description: 'Prepare the desktop and mobile homepage wireframes.', priority: 'High', status: 'In Progress', dueDate: '2027-01-05', createdAt: '2026-12-10' },
    { id: 't2', projectId: 'p1', title: 'Build navigation component', description: 'Create responsive navigation and mobile menu.', priority: 'Medium', status: 'To Do', dueDate: '2027-01-08', createdAt: '2026-12-11' },
    { id: 't3', projectId: 'p2', title: 'Finalize onboarding flow', description: 'Review the onboarding screens and copy.', priority: 'High', status: 'Completed', dueDate: '2026-12-20', createdAt: '2026-12-08' },
    { id: 't4', projectId: 'p3', title: 'Draft launch announcement', description: 'Write the first draft for the launch announcement.', priority: 'Low', status: 'To Do', dueDate: '2027-01-12', createdAt: '2026-12-12' }
  ]
};
export function readData() {
  if (typeof window === 'undefined') return starterData;
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    if (!value) return starterData;
    const data = JSON.parse(value);
    if (!data || !Array.isArray(data.projects) || !Array.isArray(data.tasks)) return starterData;
    return {
      projects: data.projects.filter(project => project && typeof project === 'object' && project.id != null),
      tasks: data.tasks.filter(task => task && typeof task === 'object' && task.id != null)
    };
  }
  catch { return starterData; }
}
export function writeData(data) { if (typeof window !== 'undefined') localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }

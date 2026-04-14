import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Sidebar from '@/components/Sidebar.jsx';
import ProjectCard from '@/components/ProjectCard.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Search, FolderKanban } from 'lucide-react';
import { useProjects } from '@/hooks/useProjects.js';
import { Skeleton } from '@/components/ui/skeleton';

const ProjectsPage = () => {
  const { projects, loading, searchQuery, setSearchQuery, statusFilter, setStatusFilter } = useProjects();

  const filterButtons = [
    { label: 'All', value: 'All' },
    { label: 'Active', value: 'Active' },
    { label: 'Archived', value: 'Archived' }
  ];

  return (
    <>
      <Helmet>
        <title>Projects - Project Manager</title>
        <meta name="description" content="View and manage all your projects in one place" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <Sidebar />
        
        <main className="py-8 px-6">
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold mb-2" style={{letterSpacing: '-0.02em'}}>
                  Projects
                </h1>
                <p className="text-muted-foreground">
                  Manage and track all your projects
                </p>
              </div>
              <Button className="transition-all duration-200 active:scale-98">
                <Plus className="h-4 w-4 mr-2" />
                Create project
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search projects..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 transition-all duration-200"
                />
              </div>
              <div className="flex gap-2">
                {filterButtons.map(button => (
                  <Button
                    key={button.value}
                    variant={statusFilter === button.value ? 'default' : 'outline'}
                    onClick={() => setStatusFilter(button.value)}
                    className="transition-all duration-200 active:scale-98"
                  >
                    {button.label}
                  </Button>
                ))}
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className="space-y-3">
                    <Skeleton className="h-48 w-full rounded-xl" />
                  </div>
                ))}
              </div>
            ) : projects.length === 0 ? (
              <div className="text-center py-16">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-muted mb-4">
                  <FolderKanban className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2">No projects found</h3>
                <p className="text-muted-foreground mb-6">
                  {searchQuery ? 'Try adjusting your search' : 'Create your first project to get started'}
                </p>
                {!searchQuery && (
                  <Button className="transition-all duration-200 active:scale-98">
                    <Plus className="h-4 w-4 mr-2" />
                    Create project
                  </Button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map(project => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
};

export default ProjectsPage;
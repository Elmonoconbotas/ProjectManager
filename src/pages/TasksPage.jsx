import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Sidebar from '@/components/Sidebar.jsx';
import { CheckSquare } from 'lucide-react';

const TasksPage = () => {
  return (
    <>
      <Helmet>
        <title>My tasks - Project Manager</title>
        <meta name="description" content="View and manage your assigned tasks" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <Sidebar />
        
        <main className="py-8 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center py-16">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-muted mb-4">
                <CheckSquare className="h-8 w-8 text-muted-foreground" />
              </div>
              <h1 className="text-3xl font-bold mb-2" style={{letterSpacing: '-0.02em'}}>
                My tasks
              </h1>
              <p className="text-muted-foreground max-w-md mx-auto">
                Task management features are coming soon. You'll be able to view, create, and manage your tasks here.
              </p>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default TasksPage;
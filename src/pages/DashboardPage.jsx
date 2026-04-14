import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { useAuth } from '@/contexts/AuthContext.jsx';
import Header from '@/components/Header.jsx';
import Sidebar from '@/components/Sidebar.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FolderKanban, CheckSquare, CheckCircle2, Users } from 'lucide-react';

const DashboardPage = () => {
  const { currentUser } = useAuth();
  const [stats, setStats] = useState({
    totalProjects: 0,
    totalTasks: 0,
    completedTasks: 0,
    teamMembers: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const storedProjects = localStorage.getItem('projects');
        const projects = storedProjects ? JSON.parse(storedProjects) : [];
        
        const storedTasks = localStorage.getItem('tasks');
        const tasks = storedTasks ? JSON.parse(storedTasks) : [];
        
        const completedTasks = tasks.filter(task => task.status === 'Done').length;
        
        // For team members, count unique users in tasks and projects
        const userIds = new Set();
        tasks.forEach(task => {
          if (task.assigned_to) userIds.add(task.assigned_to);
          if (task.created_by) userIds.add(task.created_by);
        });
        projects.forEach(project => {
          if (project.created_by) userIds.add(project.created_by);
          if (project.members) project.members.forEach(member => userIds.add(member));
        });
        
        setStats({
          totalProjects: projects.length,
          totalTasks: tasks.length,
          completedTasks,
          teamMembers: userIds.size
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      title: 'Total projects',
      value: stats.totalProjects,
      icon: FolderKanban,
      color: 'text-blue-600 dark:text-blue-400',
      bgColor: 'bg-blue-50 dark:bg-blue-950/30'
    },
    {
      title: 'Total tasks',
      value: stats.totalTasks,
      icon: CheckSquare,
      color: 'text-purple-600 dark:text-purple-400',
      bgColor: 'bg-purple-50 dark:bg-purple-950/30'
    },
    {
      title: 'Completed tasks',
      value: stats.completedTasks,
      icon: CheckCircle2,
      color: 'text-emerald-600 dark:text-emerald-400',
      bgColor: 'bg-emerald-50 dark:bg-emerald-950/30'
    },
    {
      title: 'Team members',
      value: stats.teamMembers,
      icon: Users,
      color: 'text-orange-600 dark:text-orange-400',
      bgColor: 'bg-orange-50 dark:bg-orange-950/30'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Dashboard - Project Manager</title>
        <meta name="description" content="View your project overview, task statistics, and team activity" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <Sidebar />
        
        <main className="py-8 px-6">
          <div className="max-w-7xl mx-auto space-y-8">
            <div>
              <h1 className="text-3xl font-bold mb-2" style={{letterSpacing: '-0.02em'}}>
                Welcome back, {currentUser?.name?.split(' ')[0] || 'there'}
              </h1>
              <p className="text-muted-foreground">
                Here's what's happening with your projects today
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {statCards.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <Card 
                    key={stat.title}
                    className="transition-all duration-200 hover:shadow-lg hover:-translate-y-1"
                  >
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-sm font-medium text-muted-foreground">
                        {stat.title}
                      </CardTitle>
                      <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                        <Icon className={`h-5 w-5 ${stat.color}`} />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold">
                        {loading ? (
                          <div className="h-9 w-16 bg-muted animate-pulse rounded"></div>
                        ) : (
                          stat.value
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Activity feed coming soon
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Upcoming deadlines</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Deadline tracking coming soon
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default DashboardPage;
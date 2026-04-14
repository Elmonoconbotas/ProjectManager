import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Sidebar from '@/components/Sidebar.jsx';
import TaskCard from '@/components/TaskCard.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, CheckSquare, Plus, SlidersHorizontal } from 'lucide-react';
import { useMyTasks } from '@/hooks/useMyTasks.js';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';

const MyTasksPage = () => {
  const { 
    tasks, 
    loading, 
    statusFilter, 
    setStatusFilter, 
    priorityFilter, 
    setPriorityFilter, 
    searchQuery, 
    setSearchQuery,
    sortBy,
    setSortBy
  } = useMyTasks();

  const statusButtons = ['All', 'Todo', 'In Progress', 'Done'];
  const priorityButtons = ['All', 'High', 'Medium', 'Low'];

  const handleTaskClick = (task) => {
    toast.info(`Task details for "${task.title}" coming soon.`);
  };

  return (
    <>
      <Helmet>
        <title>My Tasks - Project Manager</title>
        <meta name="description" content="View and manage your assigned tasks" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <Sidebar />
        
        <main className="py-8 px-6">
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold mb-2" style={{letterSpacing: '-0.02em'}}>
                  My Tasks
                </h1>
                <p className="text-muted-foreground">
                  Manage your assigned tasks across all projects
                </p>
              </div>
              <Button className="transition-all duration-200 active:scale-98">
                <Plus className="h-4 w-4 mr-2" />
                New Task
              </Button>
            </div>

            <div className="flex flex-col lg:flex-row gap-4 bg-card p-4 rounded-xl border border-border shadow-sm">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search tasks by title..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 bg-background"
                />
              </div>
              
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-muted-foreground">Status:</span>
                  <div className="flex gap-1">
                    {statusButtons.map(status => (
                      <Button
                        key={status}
                        size="sm"
                        variant={statusFilter === status ? 'default' : 'ghost'}
                        onClick={() => setStatusFilter(status)}
                        className="h-8 text-xs"
                      >
                        {status}
                      </Button>
                    ))}
                  </div>
                </div>
                
                <div className="h-6 w-px bg-border hidden lg:block"></div>

                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-muted-foreground">Priority:</span>
                  <div className="flex gap-1">
                    {priorityButtons.map(priority => (
                      <Button
                        key={priority}
                        size="sm"
                        variant={priorityFilter === priority ? 'secondary' : 'ghost'}
                        onClick={() => setPriorityFilter(priority)}
                        className={`h-8 text-xs ${priorityFilter === priority ? 'bg-secondary text-secondary-foreground' : ''}`}
                      >
                        {priority}
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="h-6 w-px bg-border hidden lg:block"></div>

                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="h-8 w-[140px] text-xs bg-background">
                      <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Due Date">Due Date</SelectItem>
                      <SelectItem value="Priority">Priority</SelectItem>
                      <SelectItem value="Recently Updated">Recently Updated</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                  <Skeleton key={i} className="h-36 w-full rounded-xl" />
                ))}
              </div>
            ) : tasks.length === 0 ? (
              <div className="text-center py-20 bg-card rounded-2xl border border-border border-dashed">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
                  <CheckSquare className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2">No tasks found</h3>
                <p className="text-muted-foreground max-w-sm mx-auto mb-6">
                  {searchQuery || statusFilter !== 'All' || priorityFilter !== 'All' 
                    ? "We couldn't find any tasks matching your current filters. Try adjusting them." 
                    : "You don't have any tasks assigned to you yet. Enjoy your free time!"}
                </p>
                {(searchQuery || statusFilter !== 'All' || priorityFilter !== 'All') && (
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setSearchQuery('');
                      setStatusFilter('All');
                      setPriorityFilter('All');
                    }}
                  >
                    Clear all filters
                  </Button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {tasks.map(task => (
                  <TaskCard key={task.id} task={task} onClick={handleTaskClick} />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
};

export default MyTasksPage;
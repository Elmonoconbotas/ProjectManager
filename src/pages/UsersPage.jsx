import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Sidebar from '@/components/Sidebar.jsx';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Users as UsersIcon, Mail, FolderKanban, CheckSquare, Plus } from 'lucide-react';
import { useUsers } from '@/hooks/useUsers.js';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';

const UsersPage = () => {
  const { users, loading, searchQuery, setSearchQuery, statusFilter, setStatusFilter } = useUsers();

  const getInitials = (name, email) => {
    if (name) return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    return email?.charAt(0).toUpperCase() || 'U';
  };

  return (
    <>
      <Helmet>
        <title>Team Members - Project Manager</title>
        <meta name="description" content="View and manage team members" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <Sidebar />
        
        <main className="py-8 px-6">
          <div className="max-w-7xl mx-auto space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold mb-2" style={{letterSpacing: '-0.02em'}}>
                  Team Directory
                </h1>
                <p className="text-muted-foreground">
                  Find and collaborate with people across your organization
                </p>
              </div>
              <Button className="transition-all duration-200 active:scale-98">
                <Plus className="h-4 w-4 mr-2" />
                Add User
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name or email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 bg-card transition-all duration-200"
                />
              </div>
              <div className="flex gap-2">
                {['All', 'Active', 'Inactive'].map(status => (
                  <Button
                    key={status}
                    variant={statusFilter === status ? 'default' : 'outline'}
                    onClick={() => setStatusFilter(status)}
                    className="transition-all duration-200 active:scale-98"
                  >
                    {status}
                  </Button>
                ))}
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                  <Card key={i} className="overflow-hidden">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4 mb-4">
                        <Skeleton className="h-12 w-12 rounded-full" />
                        <div className="space-y-2 flex-1">
                          <Skeleton className="h-4 w-3/4" />
                          <Skeleton className="h-3 w-1/2" />
                        </div>
                      </div>
                      <div className="space-y-2 pt-4 border-t border-border">
                        <Skeleton className="h-3 w-full" />
                        <Skeleton className="h-3 w-2/3" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : users.length === 0 ? (
              <div className="text-center py-20 bg-card rounded-2xl border border-border border-dashed">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
                  <UsersIcon className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2">No team members found</h3>
                <p className="text-muted-foreground max-w-sm mx-auto mb-6">
                  {searchQuery || statusFilter !== 'All'
                    ? "We couldn't find anyone matching your search criteria." 
                    : "Your team directory is empty."}
                </p>
                {(searchQuery || statusFilter !== 'All') && (
                  <Button variant="outline" onClick={() => { setSearchQuery(''); setStatusFilter('All'); }}>
                    Clear filters
                  </Button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {users.map(user => (
                  <Card key={user.id} className="group hover:shadow-md transition-all duration-200 cursor-pointer">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-5">
                        <div className="flex items-start gap-4">
                          <Avatar className="h-12 w-12 border border-border">
                            <AvatarFallback className="bg-primary/10 text-primary font-medium">
                              {getInitials(user.name, user.email)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-base truncate group-hover:text-primary transition-colors">
                              {user.name || 'Unnamed User'}
                            </h3>
                            <div className="flex items-center text-sm text-muted-foreground mt-0.5">
                              <Mail className="h-3 w-3 mr-1.5 flex-shrink-0" />
                              <span className="truncate">{user.email}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 mb-4">
                        <Badge variant="secondary" className="text-[10px] font-medium">
                          {user.role || 'Member'}
                        </Badge>
                        <Badge 
                          variant="outline" 
                          className={`text-[10px] font-medium ${user.status === 'Inactive' ? 'text-muted-foreground' : 'text-emerald-600 border-emerald-200 bg-emerald-50 dark:bg-emerald-900/20 dark:border-emerald-800'}`}
                        >
                          {user.status || 'Active'}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-4 border-t border-border/50">
                        <div className="flex flex-col">
                          <span className="text-xs text-muted-foreground mb-1 flex items-center">
                            <FolderKanban className="h-3 w-3 mr-1" /> Projects
                          </span>
                          <span className="font-medium text-sm">{user.projectCount || 0}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-xs text-muted-foreground mb-1 flex items-center">
                            <CheckSquare className="h-3 w-3 mr-1" /> Tasks
                          </span>
                          <span className="font-medium text-sm">{user.taskCount || 0}</span>
                        </div>
                      </div>
                      
                      <div className="mt-4 pt-3 border-t border-border/50 text-xs text-muted-foreground text-center">
                        Last active: {user.last_login ? format(new Date(user.last_login), 'MMM d, yyyy') : 'Recently'}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
};

export default UsersPage;
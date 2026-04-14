import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Sidebar from '@/components/Sidebar.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { User, Bell, Sliders, Shield, Link as LinkIcon, Loader2, Trash2 } from 'lucide-react';
import { useSettings } from '@/hooks/useSettings.js';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { toast } from 'sonner';

const SettingsPage = () => {
  const { getSettings, updateSettings, loading } = useSettings();
  const { currentUser, logout } = useAuth();
  const [settings, setSettings] = useState(null);
  const [isFetching, setIsFetching] = useState(true);

  useEffect(() => {
    const fetchSettings = async () => {
      const data = await getSettings();
      if (data) {
        setSettings({
          email_notifications: data.email_notifications ?? true,
          task_reminders: data.task_reminders ?? true,
          project_updates: data.project_updates ?? true,
          notification_frequency: data.notification_frequency || 'Instant',
          theme: data.theme || 'light',
          language: data.language || 'English',
          date_format: data.date_format || 'MM/DD/YYYY',
          timezone: data.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone,
          items_per_page: data.items_per_page?.toString() || '25',
        });
      }
      setIsFetching(false);
    };
    fetchSettings();
  }, []);

  const handleSave = async (section) => {
    const res = await updateSettings(settings);
    if (res.success) {
      toast.success(`${section} settings saved successfully`);
    } else {
      toast.error(`Failed to save ${section} settings`);
    }
  };

  const handleDeleteAccount = async () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      try {
        // Simulate account deletion - clear localStorage
        localStorage.clear();
        toast.success('Account deleted');
        logout();
      } catch (err) {
        toast.error('Failed to delete account');
      }
    }
  };

  if (isFetching) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Settings - Project Manager</title>
        <meta name="description" content="Manage your account settings and preferences" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <Sidebar />
        
        <main className="py-8 px-6">
          <div className="max-w-6xl mx-auto space-y-8">
            <div>
              <h1 className="text-3xl font-bold mb-2" style={{letterSpacing: '-0.02em'}}>
                Settings
              </h1>
              <p className="text-muted-foreground">
                Manage your account settings and preferences
              </p>
            </div>

            <Tabs defaultValue="account" className="flex flex-col md:flex-row gap-8">
              <TabsList className="flex flex-col h-auto bg-transparent space-y-1 w-full md:w-64 items-start justify-start">
                <TabsTrigger value="account" className="w-full justify-start px-4 py-2.5 data-[state=active]:bg-card data-[state=active]:shadow-sm">
                  <User className="h-4 w-4 mr-2" /> Account
                </TabsTrigger>
                <TabsTrigger value="notifications" className="w-full justify-start px-4 py-2.5 data-[state=active]:bg-card data-[state=active]:shadow-sm">
                  <Bell className="h-4 w-4 mr-2" /> Notifications
                </TabsTrigger>
                <TabsTrigger value="preferences" className="w-full justify-start px-4 py-2.5 data-[state=active]:bg-card data-[state=active]:shadow-sm">
                  <Sliders className="h-4 w-4 mr-2" /> Preferences
                </TabsTrigger>
                <TabsTrigger value="security" className="w-full justify-start px-4 py-2.5 data-[state=active]:bg-card data-[state=active]:shadow-sm">
                  <Shield className="h-4 w-4 mr-2" /> Security
                </TabsTrigger>
                <TabsTrigger value="integrations" className="w-full justify-start px-4 py-2.5 data-[state=active]:bg-card data-[state=active]:shadow-sm">
                  <LinkIcon className="h-4 w-4 mr-2" /> Integrations
                </TabsTrigger>
              </TabsList>

              <div className="flex-1">
                <TabsContent value="account" className="mt-0 space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Account Information</CardTitle>
                      <CardDescription>Your basic account details are managed in your profile.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between p-4 border rounded-lg bg-muted/30">
                        <div>
                          <p className="font-medium">{currentUser?.name}</p>
                          <p className="text-sm text-muted-foreground">{currentUser?.email}</p>
                        </div>
                        <Button variant="outline" onClick={() => window.location.href = '/profile'}>
                          Edit Profile
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-destructive/20">
                    <CardHeader>
                      <CardTitle className="text-destructive">Danger Zone</CardTitle>
                      <CardDescription>Permanently delete your account and all associated data.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button variant="destructive" onClick={handleDeleteAccount}>
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete Account
                      </Button>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="notifications" className="mt-0 space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Notification Preferences</CardTitle>
                      <CardDescription>Choose what you want to be notified about.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Email Notifications</Label>
                            <p className="text-sm text-muted-foreground">Receive emails about your account activity.</p>
                          </div>
                          <Switch 
                            checked={settings?.email_notifications} 
                            onCheckedChange={(v) => setSettings({...settings, email_notifications: v})} 
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Task Reminders</Label>
                            <p className="text-sm text-muted-foreground">Get notified when tasks are due soon.</p>
                          </div>
                          <Switch 
                            checked={settings?.task_reminders} 
                            onCheckedChange={(v) => setSettings({...settings, task_reminders: v})} 
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Project Updates</Label>
                            <p className="text-sm text-muted-foreground">Receive updates when projects change status.</p>
                          </div>
                          <Switch 
                            checked={settings?.project_updates} 
                            onCheckedChange={(v) => setSettings({...settings, project_updates: v})} 
                          />
                        </div>
                      </div>

                      <div className="space-y-2 pt-4 border-t">
                        <Label>Notification Frequency</Label>
                        <Select 
                          value={settings?.notification_frequency} 
                          onValueChange={(v) => setSettings({...settings, notification_frequency: v})}
                        >
                          <SelectTrigger className="w-full sm:w-[300px]">
                            <SelectValue placeholder="Select frequency" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Instant">Instant</SelectItem>
                            <SelectItem value="Daily">Daily Digest</SelectItem>
                            <SelectItem value="Weekly">Weekly Summary</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <Button onClick={() => handleSave('Notifications')} disabled={loading}>
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Save Preferences
                      </Button>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="preferences" className="mt-0 space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>App Preferences</CardTitle>
                      <CardDescription>Customize how the application looks and feels.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label>Language</Label>
                          <Select 
                            value={settings?.language} 
                            onValueChange={(v) => setSettings({...settings, language: v})}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select language" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="English">English</SelectItem>
                              <SelectItem value="Spanish">Spanish</SelectItem>
                              <SelectItem value="French">French</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label>Date Format</Label>
                          <Select 
                            value={settings?.date_format} 
                            onValueChange={(v) => setSettings({...settings, date_format: v})}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select format" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                              <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label>Items Per Page</Label>
                          <Select 
                            value={settings?.items_per_page} 
                            onValueChange={(v) => setSettings({...settings, items_per_page: v})}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select amount" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="10">10 items</SelectItem>
                              <SelectItem value="25">25 items</SelectItem>
                              <SelectItem value="50">50 items</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <Button onClick={() => handleSave('App')} disabled={loading}>
                        {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Save Preferences
                      </Button>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="security" className="mt-0 space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Security Settings</CardTitle>
                      <CardDescription>Manage your account security and active sessions.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="space-y-0.5">
                          <Label className="text-base">Two-Factor Authentication</Label>
                          <p className="text-sm text-muted-foreground">Add an extra layer of security to your account.</p>
                        </div>
                        <Button variant="outline" onClick={() => toast.info('2FA setup coming soon')}>
                          Enable
                        </Button>
                      </div>

                      <div className="space-y-4 pt-4 border-t">
                        <h3 className="font-medium">Active Sessions</h3>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg border">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-background rounded-md shadow-sm">
                                <Shield className="h-4 w-4 text-primary" />
                              </div>
                              <div>
                                <p className="text-sm font-medium">Current Session (Mac OS, Chrome)</p>
                                <p className="text-xs text-muted-foreground">Active now • IP: 192.168.1.1</p>
                              </div>
                            </div>
                            <Badge variant="secondary">Current</Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="integrations" className="mt-0 space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Connected Apps</CardTitle>
                      <CardDescription>Manage third-party integrations and API keys.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center py-12 border-2 border-dashed rounded-xl">
                        <LinkIcon className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
                        <h3 className="font-medium mb-1">No integrations yet</h3>
                        <p className="text-sm text-muted-foreground mb-4">Connect your favorite tools to streamline your workflow.</p>
                        <Button variant="outline" onClick={() => toast.info('Integrations marketplace coming soon')}>
                          Browse Apps
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </main>
      </div>
    </>
  );
};

export default SettingsPage;
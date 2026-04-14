import React, { useRef, useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Sidebar from '@/components/Sidebar.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import FormInput from '@/components/FormInput.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { useProfile } from '@/hooks/useProfile.js';
import { useForm } from '@/hooks/useForm.js';
import { toast } from 'sonner';
import { Camera, Loader2, Calendar, Clock, ShieldCheck } from 'lucide-react';
import { format } from 'date-fns';

const ProfilePage = () => {
  const { currentUser } = useAuth();
  const { updateProfile, changePassword, uploadAvatar, loading } = useProfile();
  const fileInputRef = useRef(null);
  const [completion, setCompletion] = useState(0);

  const profileForm = useForm(
    { name: currentUser?.name || '', email: currentUser?.email || '' },
    { name: { required: true }, email: { required: true, email: true } }
  );

  const passwordForm = useForm(
    { currentPassword: '', newPassword: '', confirmPassword: '' },
    { 
      currentPassword: { required: true }, 
      newPassword: { required: true, minLength: 8 },
      confirmPassword: { required: true, match: 'newPassword' }
    }
  );

  useEffect(() => {
    if (currentUser) {
      let score = 0;
      if (currentUser.name) score += 25;
      if (currentUser.email) score += 25;
      if (currentUser.avatar) score += 25;
      if (currentUser.verified) score += 25;
      setCompletion(score);
    }
  }, [currentUser]);

  const handleProfileSubmit = async (values) => {
    const res = await updateProfile({ name: values.name, email: values.email });
    if (res.success) {
      toast.success('Profile updated successfully');
    } else {
      toast.error(res.error || 'Failed to update profile');
    }
  };

  const handlePasswordSubmit = async (values) => {
    const res = await changePassword(values.currentPassword, values.newPassword, values.confirmPassword);
    if (res.success) {
      toast.success('Password changed successfully');
      passwordForm.reset();
    } else {
      toast.error(res.error || 'Failed to change password');
    }
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const res = await uploadAvatar(file);
    if (res.success) {
      toast.success('Avatar updated successfully');
    } else {
      toast.error(res.error || 'Failed to upload avatar');
    }
  };

  const getInitials = (name) => {
    if (!name) return currentUser?.email?.charAt(0).toUpperCase() || 'U';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <>
      <Helmet>
        <title>Profile - Project Manager</title>
        <meta name="description" content="Manage your personal profile and security settings" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <Sidebar />
        
        <main className="py-8 px-6">
          <div className="max-w-5xl mx-auto space-y-8">
            <div>
              <h1 className="text-3xl font-bold mb-2" style={{letterSpacing: '-0.02em'}}>
                Profile Settings
              </h1>
              <p className="text-muted-foreground">
                Manage your personal information and security preferences
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1 space-y-6">
                <Card className="overflow-hidden border-none shadow-md">
                  <div className="h-24 bg-gradient-to-r from-primary/40 to-accent/40"></div>
                  <CardContent className="pt-0 flex flex-col items-center text-center relative">
                    <div className="relative group -mt-12 mb-4">
                      <Avatar className="h-24 w-24 border-4 border-background shadow-sm">
                        <AvatarFallback className="bg-primary/10 text-primary text-2xl font-semibold">
                          {getInitials(currentUser?.name)}
                        </AvatarFallback>
                      </Avatar>
                      <button 
                        onClick={() => fileInputRef.current?.click()}
                        className="absolute bottom-0 right-0 p-1.5 bg-primary text-primary-foreground rounded-full shadow-md hover:bg-primary/90 transition-colors"
                        disabled={loading}
                        aria-label="Upload avatar"
                      >
                        <Camera className="h-4 w-4" />
                      </button>
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleAvatarChange} 
                        accept="image/*" 
                        className="hidden" 
                      />
                    </div>
                    <h3 className="font-semibold text-xl">{currentUser?.name || 'User'}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{currentUser?.email}</p>
                    
                    <div className="w-full flex items-center justify-center gap-2 mb-6">
                      <ShieldCheck className="h-4 w-4 text-emerald-500" />
                      <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                        {currentUser?.role || 'Member'}
                      </span>
                    </div>

                    <div className="w-full space-y-2 text-left">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Profile Completion</span>
                        <span className="font-medium">{completion}%</span>
                      </div>
                      <Progress value={completion} className="h-2" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Account Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-3 text-sm">
                      <div className="p-2 bg-muted rounded-lg">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="text-muted-foreground">Member since</p>
                        <p className="font-medium">
                          {currentUser?.created ? format(new Date(currentUser.created), 'MMMM d, yyyy') : 'Unknown'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="p-2 bg-muted rounded-lg">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="text-muted-foreground">Last login</p>
                        <p className="font-medium">
                          {currentUser?.last_login ? format(new Date(currentUser.last_login), 'MMMM d, yyyy') : 'Today'}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="lg:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                    <CardDescription>Update your basic profile details</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={(e) => { e.preventDefault(); profileForm.handleSubmit(handleProfileSubmit); }} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <FormInput
                          id="name"
                          label="Full Name"
                          value={profileForm.values.name}
                          onChange={(e) => profileForm.handleChange('name', e.target.value)}
                          error={profileForm.errors.name}
                          disabled={loading}
                        />
                        <FormInput
                          id="email"
                          label="Email Address"
                          type="email"
                          value={profileForm.values.email}
                          onChange={(e) => profileForm.handleChange('email', e.target.value)}
                          error={profileForm.errors.email}
                          disabled={loading}
                        />
                      </div>
                      <div className="flex justify-end pt-2">
                        <Button type="submit" disabled={loading || profileForm.isSubmitting}>
                          {(loading || profileForm.isSubmitting) && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                          Save Changes
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Change Password</CardTitle>
                    <CardDescription>Ensure your account is using a long, random password to stay secure</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={(e) => { e.preventDefault(); passwordForm.handleSubmit(handlePasswordSubmit); }} className="space-y-5">
                      <FormInput
                        id="currentPassword"
                        label="Current Password"
                        type="password"
                        value={passwordForm.values.currentPassword}
                        onChange={(e) => passwordForm.handleChange('currentPassword', e.target.value)}
                        error={passwordForm.errors.currentPassword}
                        disabled={loading}
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <FormInput
                          id="newPassword"
                          label="New Password"
                          type="password"
                          value={passwordForm.values.newPassword}
                          onChange={(e) => passwordForm.handleChange('newPassword', e.target.value)}
                          error={passwordForm.errors.newPassword}
                          disabled={loading}
                        />
                        <FormInput
                          id="confirmPassword"
                          label="Confirm New Password"
                          type="password"
                          value={passwordForm.values.confirmPassword}
                          onChange={(e) => passwordForm.handleChange('confirmPassword', e.target.value)}
                          error={passwordForm.errors.confirmPassword}
                          disabled={loading}
                        />
                      </div>
                      <div className="flex justify-end pt-2">
                        <Button type="submit" variant="secondary" disabled={loading || passwordForm.isSubmitting}>
                          {(loading || passwordForm.isSubmitting) && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                          Update Password
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default ProfilePage;
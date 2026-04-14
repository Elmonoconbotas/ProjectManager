import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { Button } from '@/components/ui/button';
import FormInput from '@/components/FormInput.jsx';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useForm } from '@/hooks/useForm.js';
import { Sparkles } from 'lucide-react';
import { toast } from 'sonner';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [rememberMe, setRememberMe] = useState(false);

  const { values, errors, isSubmitting, handleChange, handleSubmit, setErrors } = useForm(
    { email: '', password: '' },
    {
      email: { required: true, email: true },
      password: { required: true, minLength: 8 }
    }
  );

  const onSubmit = async (formValues) => {
    try {
      await login(formValues.email, formValues.password);
      toast.success('Welcome back');
      navigate('/dashboard');
    } catch (error) {
      setErrors({ password: 'Invalid email or password' });
      toast.error('Login failed');
    }
  };

  return (
    <>
      <Helmet>
        <title>Login - Project Manager</title>
        <meta name="description" content="Sign in to your Project Manager account to access your projects and tasks" />
      </Helmet>

      <div className="min-h-screen grid lg:grid-cols-2">
        <div className="hidden lg:flex flex-col justify-center px-12 bg-gradient-to-br from-primary/10 via-background to-accent/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-slate-900/[0.04] dark:bg-grid-slate-100/[0.03]" style={{
            backgroundImage: 'linear-gradient(to right, rgb(148 163 184 / 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgb(148 163 184 / 0.1) 1px, transparent 1px)',
            backgroundSize: '4rem 4rem'
          }}></div>
          
          <div className="relative z-10 max-w-lg">
            <div className="flex items-center gap-3 mb-8">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground font-bold text-2xl shadow-lg">
                PM
              </div>
              <h1 className="text-3xl font-bold text-foreground">Project Manager</h1>
            </div>
            
            <h2 className="text-4xl font-bold mb-6 leading-tight" style={{letterSpacing: '-0.02em'}}>
              Manage projects with clarity and focus
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Streamline your workflow with intuitive project tracking, task management, and team collaboration tools designed for modern teams.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Real-time collaboration</h3>
                  <p className="text-sm text-muted-foreground">Work together seamlessly with your team</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Track progress effortlessly</h3>
                  <p className="text-sm text-muted-foreground">Stay on top of deadlines and deliverables</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center px-6 py-12 bg-background">
          <div className="w-full max-w-md space-y-8">
            <div className="text-center lg:text-left">
              <h2 className="text-3xl font-bold mb-2">Welcome back</h2>
              <p className="text-muted-foreground">Sign in to continue to your account</p>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleSubmit(onSubmit); }} className="space-y-6">
              <FormInput
                id="email"
                label="Email address"
                type="email"
                placeholder="you@example.com"
                value={values.email}
                onChange={(e) => handleChange('email', e.target.value)}
                error={errors.email}
                disabled={isSubmitting}
              />

              <FormInput
                id="password"
                label="Password"
                type="password"
                placeholder="Enter your password"
                value={values.password}
                onChange={(e) => handleChange('password', e.target.value)}
                error={errors.password}
                disabled={isSubmitting}
              />

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="remember" 
                    checked={rememberMe}
                    onCheckedChange={setRememberMe}
                  />
                  <Label htmlFor="remember" className="text-sm font-medium cursor-pointer">
                    Remember me
                  </Label>
                </div>
                <Link to="/forgot-password" className="text-sm font-medium text-primary hover:underline transition-colors duration-200">
                  Forgot password?
                </Link>
              </div>

              <Button 
                type="submit" 
                className="w-full transition-all duration-200 active:scale-98"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Signing in...' : 'Sign in'}
              </Button>

              <p className="text-center text-sm text-muted-foreground">
                Don't have an account?{' '}
                <Link to="/register" className="font-medium text-primary hover:underline transition-colors duration-200">
                  Create account
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
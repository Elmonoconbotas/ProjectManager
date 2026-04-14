import React from 'react';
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

const SignupPage = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [acceptTerms, setAcceptTerms] = React.useState(false);

  const { values, errors, isSubmitting, handleChange, handleSubmit, setErrors } = useForm(
    { name: '', email: '', password: '', passwordConfirm: '' },
    {
      name: { required: true },
      email: { required: true, email: true },
      password: { required: true, minLength: 8 },
      passwordConfirm: { required: true, match: 'password' }
    }
  );

  const onSubmit = async (formValues) => {
    if (!acceptTerms) {
      toast.error('Please accept the terms and conditions');
      return;
    }

    try {
      await signup(formValues.email, formValues.password, formValues.passwordConfirm, formValues.name);
      toast.success('Account created successfully');
      navigate('/dashboard');
    } catch (error) {
      if (error.message.includes('email')) {
        setErrors({ email: 'Email already exists' });
      } else {
        setErrors({ password: 'Failed to create account' });
      }
      toast.error('Signup failed');
    }
  };

  return (
    <>
      <Helmet>
        <title>Create account - Project Manager</title>
        <meta name="description" content="Create your Project Manager account to start managing projects and collaborating with your team" />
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
              Start managing projects today
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Join teams worldwide who trust Project Manager to deliver projects on time and within budget.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Free to get started</h3>
                  <p className="text-sm text-muted-foreground">No credit card required</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold mb-1">Unlimited projects</h3>
                  <p className="text-sm text-muted-foreground">Scale as your team grows</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center px-6 py-12 bg-background">
          <div className="w-full max-w-md space-y-8">
            <div className="text-center lg:text-left">
              <h2 className="text-3xl font-bold mb-2">Create your account</h2>
              <p className="text-muted-foreground">Get started with Project Manager</p>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleSubmit(onSubmit); }} className="space-y-6">
              <FormInput
                id="name"
                label="Full name"
                type="text"
                placeholder="Maya Chen"
                value={values.name}
                onChange={(e) => handleChange('name', e.target.value)}
                error={errors.name}
                disabled={isSubmitting}
              />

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
                placeholder="At least 8 characters"
                value={values.password}
                onChange={(e) => handleChange('password', e.target.value)}
                error={errors.password}
                disabled={isSubmitting}
              />

              <FormInput
                id="passwordConfirm"
                label="Confirm password"
                type="password"
                placeholder="Re-enter your password"
                value={values.passwordConfirm}
                onChange={(e) => handleChange('passwordConfirm', e.target.value)}
                error={errors.passwordConfirm}
                disabled={isSubmitting}
              />

              <div className="flex items-start space-x-2">
                <Checkbox 
                  id="terms" 
                  checked={acceptTerms}
                  onCheckedChange={setAcceptTerms}
                  className="mt-1"
                />
                <Label htmlFor="terms" className="text-sm leading-relaxed cursor-pointer">
                  I agree to the{' '}
                  <Link to="/terms" className="font-medium text-primary hover:underline">
                    Terms of Service
                  </Link>
                  {' '}and{' '}
                  <Link to="/privacy" className="font-medium text-primary hover:underline">
                    Privacy Policy
                  </Link>
                </Label>
              </div>

              <Button 
                type="submit" 
                className="w-full transition-all duration-200 active:scale-98"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Creating account...' : 'Create account'}
              </Button>

              <p className="text-center text-sm text-muted-foreground">
                Already have an account?{' '}
                <Link to="/login" className="font-medium text-primary hover:underline transition-colors duration-200">
                  Sign in
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignupPage;
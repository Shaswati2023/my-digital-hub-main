import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Building2, User, ArrowRight } from 'lucide-react';

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="w-full max-w-4xl text-center animate-fade-in">
        <h1 className="mb-4 text-5xl font-bold gradient-text md:text-6xl">
          Welcome to Your Portal
        </h1>
        <p className="mb-12 text-xl text-muted-foreground">
          Manage your business applications, subscriptions, and more in one place
        </p>

        <div className="grid gap-6 md:grid-cols-2 max-w-2xl mx-auto">
          <div className="card-elegant p-8 hover-scale cursor-pointer group" onClick={() => navigate('/login')}>
            <div className="mb-4 flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                <User className="h-8 w-8" />
              </div>
            </div>
            <h3 className="mb-2 text-xl font-semibold">Login</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Access your existing account
            </p>
            <Button variant="ghost" className="group-hover:bg-primary group-hover:text-primary-foreground">
              Sign In <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="card-elegant p-8 hover-scale cursor-pointer group" onClick={() => navigate('/register')}>
            <div className="mb-4 flex justify-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-secondary-foreground transition-all">
                <Building2 className="h-8 w-8" />
              </div>
            </div>
            <h3 className="mb-2 text-xl font-semibold">Register</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Create a new account
            </p>
            <Button variant="ghost" className="group-hover:bg-secondary group-hover:text-secondary-foreground">
              Get Started <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3 text-left max-w-3xl mx-auto">
          <div className="p-6">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent">
              <Grid3x3 className="h-6 w-6" />
            </div>
            <h4 className="mb-2 font-semibold">Multiple Apps</h4>
            <p className="text-sm text-muted-foreground">
              Access all your business tools in one place
            </p>
          </div>

          <div className="p-6">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <CreditCard className="h-6 w-6" />
            </div>
            <h4 className="mb-2 font-semibold">Easy Payments</h4>
            <p className="text-sm text-muted-foreground">
              Manage subscriptions and billing seamlessly
            </p>
          </div>

          <div className="p-6">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
              <Shield className="h-6 w-6" />
            </div>
            <h4 className="mb-2 font-semibold">Secure & Verified</h4>
            <p className="text-sm text-muted-foreground">
              KYC verified accounts for trusted access
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Import missing icon
import { Grid3x3, CreditCard, Shield } from 'lucide-react';

export default Landing;

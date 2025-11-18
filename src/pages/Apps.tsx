import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Briefcase,
  CheckSquare,
  GraduationCap,
  ShoppingBag,
  Building,
  Package,
  Cloud,
  BookOpen,
  Handshake,
} from 'lucide-react';

interface App {
  id: string;
  name: string;
  description: string;
  icon: any;
  forBusiness: boolean;
  forIndividual: boolean;
  subscribed?: boolean;
}

const Apps = () => {
  const { user } = useAuth();

  const allApps: App[] = [
    {
      id: 'business-partner',
      name: 'Business Partner',
      description: 'Manage business partnerships and collaborations',
      icon: Handshake,
      forBusiness: true,
      forIndividual: true,
    },
    {
      id: 'task-management',
      name: 'Task Management',
      description: 'Organize and track your tasks efficiently',
      icon: CheckSquare,
      forBusiness: true,
      forIndividual: true,
      subscribed: true,
    },
    {
      id: 'lms',
      name: 'LMS',
      description: 'Learning Management System for courses',
      icon: GraduationCap,
      forBusiness: true,
      forIndividual: true,
    },
    {
      id: 'ecommerce',
      name: 'E-Commerce',
      description: 'Sell products online with ease',
      icon: ShoppingBag,
      forBusiness: true,
      forIndividual: false,
    },
    {
      id: 'career-portal-business',
      name: 'Career Portal',
      description: 'Post jobs and manage recruitment',
      icon: Briefcase,
      forBusiness: true,
      forIndividual: false,
      subscribed: true,
    },
    {
      id: 'itam',
      name: 'ITAM',
      description: 'IT Asset Management solution',
      icon: Package,
      forBusiness: true,
      forIndividual: false,
    },
    {
      id: 'bw-services',
      name: 'BW Services',
      description: 'Business workflow services',
      icon: Building,
      forBusiness: true,
      forIndividual: false,
    },
    {
      id: 'career-portal-individual',
      name: 'Career Portal',
      description: 'Build resume, get referrals, apply for jobs',
      icon: Briefcase,
      forBusiness: false,
      forIndividual: true,
    },
    {
      id: 'cloud-storage',
      name: 'Cloud Storage',
      description: 'Secure cloud storage solution',
      icon: Cloud,
      forBusiness: false,
      forIndividual: true,
    },
    {
      id: 'learning-dev',
      name: 'L&D',
      description: 'Learning and Development programs',
      icon: BookOpen,
      forBusiness: false,
      forIndividual: true,
      subscribed: true,
    },
  ];

  const availableApps = allApps.filter((app) => {
    if (user?.type === 'business') {
      return app.forBusiness;
    }
    return app.forIndividual;
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">My Apps</h1>
        <p className="text-muted-foreground">
          Discover and manage your applications
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {availableApps.map((app) => {
          const Icon = app.icon;
          return (
            <Card key={app.id} className="card-elegant hover-scale group">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    <Icon className="h-6 w-6" />
                  </div>
                  {app.subscribed && (
                    <Badge variant="secondary">Active</Badge>
                  )}
                </div>
                <CardTitle className="mt-4">{app.name}</CardTitle>
                <CardDescription>{app.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  className="w-full"
                  variant={app.subscribed ? 'outline' : 'default'}
                >
                  {app.subscribed ? 'Open App' : 'Subscribe'}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Apps;

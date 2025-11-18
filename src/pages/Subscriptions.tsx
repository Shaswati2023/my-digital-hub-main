import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckSquare, GraduationCap, Briefcase } from 'lucide-react';
import { toast } from 'sonner';

const Subscriptions = () => {
  const subscriptions = [
    {
      id: 1,
      name: 'Task Management',
      icon: CheckSquare,
      plan: 'Pro',
      price: '₹999',
      period: 'month',
      renewalDate: '2024-12-15',
      status: 'active',
    },
    {
      id: 2,
      name: 'Career Portal',
      icon: Briefcase,
      plan: 'Business',
      price: '₹1,499',
      period: 'month',
      renewalDate: '2024-12-20',
      status: 'active',
    },
    {
      id: 3,
      name: 'L&D',
      icon: GraduationCap,
      plan: 'Premium',
      price: '₹799',
      period: 'month',
      renewalDate: '2024-12-10',
      status: 'active',
    },
  ];

  const handleRenew = (name: string) => {
    toast.success(`Renewing subscription for ${name}`);
  };

  const handleCancel = (name: string) => {
    toast.info(`Subscription for ${name} will be cancelled`);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">My Subscriptions</h1>
        <p className="text-muted-foreground">
          Manage your active subscriptions and renewals
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {subscriptions.map((sub) => {
          const Icon = sub.icon;
          return (
            <Card key={sub.id} className="card-elegant">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                    {sub.status}
                  </Badge>
                </div>
                <CardTitle className="mt-4">{sub.name}</CardTitle>
                <CardDescription>{sub.plan} Plan</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold">{sub.price}</span>
                  <span className="text-sm text-muted-foreground">/{sub.period}</span>
                </div>
                <div className="text-sm text-muted-foreground">
                  Renews on {new Date(sub.renewalDate).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => handleRenew(sub.name)}
                  >
                    Renew
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 text-destructive hover:bg-destructive/10"
                    onClick={() => handleCancel(sub.name)}
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Subscriptions;

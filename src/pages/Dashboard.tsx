import { useAuth } from '@/contexts/AuthContext';
import { Card } from '@/components/ui/card';
import { 
  TrendingUp, 
  Package, 
  CreditCard, 
  CheckCircle,
  Grid3x3,
  ShoppingCart
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();

  const stats = [
    {
      title: 'Active Apps',
      value: '3',
      icon: Grid3x3,
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      title: 'Subscriptions',
      value: '2',
      icon: Package,
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
    },
    {
      title: 'Cart Items',
      value: '1',
      icon: ShoppingCart,
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
    {
      title: 'KYC Status',
      value: user?.kycVerified ? 'Verified' : 'Pending',
      icon: CheckCircle,
      color: user?.kycVerified ? 'text-green-600' : 'text-yellow-600',
      bgColor: user?.kycVerified ? 'bg-green-100' : 'bg-yellow-100',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-muted-foreground">
          Here's what's happening with your account
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="card-elegant p-6 hover-scale">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
                <div className={`flex h-12 w-12 items-center justify-center rounded-full ${stat.bgColor} ${stat.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="card-elegant p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-4 pb-4 border-b border-border last:border-0 last:pb-0">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                  <TrendingUp className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Activity Item {i}</p>
                  <p className="text-xs text-muted-foreground">2 hours ago</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="card-elegant p-6">
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="space-y-3">
            {['Browse Apps', 'View Subscriptions', 'Check Cart', 'View Transactions'].map(
              (action) => (
                <button
                  key={action}
                  className="w-full text-left px-4 py-3 rounded-lg bg-muted hover:bg-muted/70 transition-colors"
                >
                  {action}
                </button>
              )
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;

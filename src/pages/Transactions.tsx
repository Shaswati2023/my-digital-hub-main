import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Download, Receipt } from 'lucide-react';
import { toast } from 'sonner';

const Transactions = () => {
  const transactions = [
    {
      id: 'INV-2024-001',
      date: '2024-11-15',
      description: 'Task Management Pro Plan',
      amount: 999,
      mode: 'UPI',
      status: 'completed',
    },
    {
      id: 'INV-2024-002',
      date: '2024-11-10',
      description: 'Career Portal Business Plan',
      amount: 1499,
      mode: 'Credit Card',
      status: 'completed',
    },
    {
      id: 'INV-2024-003',
      date: '2024-11-05',
      description: 'L&D Premium Plan',
      amount: 799,
      mode: 'Bank Transfer',
      status: 'completed',
    },
    {
      id: 'INV-2024-004',
      date: '2024-10-28',
      description: 'Business Partner Pro Plan',
      amount: 1299,
      mode: 'Debit Card',
      status: 'completed',
    },
  ];

  const handleDownload = (id: string) => {
    toast.success(`Downloading invoice ${id}`);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Transactions</h1>
        <p className="text-muted-foreground">
          View your payment history and download invoices
        </p>
      </div>

      <Card className="card-elegant">
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Receipt className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <p className="font-semibold">{transaction.description}</p>
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                        {transaction.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{transaction.id}</span>
                      <span>•</span>
                      <span>
                        {new Date(transaction.date).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                      <span>•</span>
                      <span>{transaction.mode}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <p className="text-lg font-bold">₹{transaction.amount.toLocaleString()}</p>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleDownload(transaction.id)}
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Transactions;

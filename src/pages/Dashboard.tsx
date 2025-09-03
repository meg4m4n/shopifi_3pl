import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  ShoppingCart, 
  Users, 
  Package, 
  CreditCard, 
  TrendingUp,
  AlertTriangle,
  Eye
} from "lucide-react";
import { mockClients, mockOrders, mockCreditTransactions } from "@/data/mockData";
import { Link } from "react-router-dom";

const Dashboard = () => {
  // Calculate statistics
  const totalClients = mockClients.length;
  const totalOrders = mockOrders.length;
  const pendingOrders = mockOrders.filter(o => o.status === 'pending' || o.status === 'processing').length;
  const totalRevenue = mockOrders.reduce((sum, order) => sum + order.totalAmount, 0);
  const clientsWithLowCredit = mockClients.filter(c => c.credit < 100).length;

  // Get recent orders
  const recentOrders = mockOrders
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  // Get clients summary
  const clientsSummary = mockClients.map(client => {
    const clientOrders = mockOrders.filter(o => o.clientId === client.id);
    const pendingClientOrders = clientOrders.filter(o => o.status === 'pending' || o.status === 'processing');
    
    return {
      ...client,
      totalOrders: clientOrders.length,
      pendingOrders: pendingClientOrders.length,
      hasLowCredit: client.credit < 100
    };
  });

  const getOrderStatusBadge = (status: string) => {
    const variants = {
      pending: 'secondary',
      processing: 'default',
      shipped: 'outline',
      delivered: 'secondary',
      cancelled: 'destructive'
    } as const;
    
    return variants[status as keyof typeof variants] || 'secondary';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Visão geral das suas operações de fulfillment
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total de Clientes
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{totalClients}</div>
            <p className="text-xs text-muted-foreground">
              {clientsWithLowCredit > 0 && (
                <span className="text-destructive">
                  {clientsWithLowCredit} com crédito baixo
                </span>
              )}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Encomendas Pendentes
            </CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{pendingOrders}</div>
            <p className="text-xs text-muted-foreground">
              de {totalOrders} encomendas totais
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Receita Total
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">€{totalRevenue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              Este mês
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Produtos em Stock
            </CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">387</div>
            <p className="text-xs text-muted-foreground">
              Variantes ativas
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold text-foreground">
              Encomendas Recentes
            </CardTitle>
            <Button variant="outline" size="sm" asChild>
              <Link to="/orders">
                <Eye className="h-4 w-4 mr-2" />
                Ver Todas
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-3 rounded-lg border border-border">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground">{order.orderNumber}</span>
                      <Badge variant={getOrderStatusBadge(order.status)}>
                        {order.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {order.customerName} • {order.storeName}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-foreground">€{order.totalAmount.toFixed(2)}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(order.createdAt).toLocaleDateString('pt-PT')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Clients Summary */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold text-foreground">
              Resumo de Clientes
            </CardTitle>
            <Button variant="outline" size="sm" asChild>
              <Link to="/clients">
                <Users className="h-4 w-4 mr-2" />
                Ver Clientes
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {clientsSummary.map((client) => (
                <div key={client.id} className="flex items-center justify-between p-3 rounded-lg border border-border">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground">{client.name}</span>
                      {client.hasLowCredit && (
                        <AlertTriangle className="h-4 w-4 text-destructive" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {client.pendingOrders} encomendas pendentes
                    </p>
                  </div>
                  <div className="text-right">
                    <p className={`font-medium ${client.hasLowCredit ? 'text-destructive' : 'text-foreground'}`}>
                      €{client.credit.toFixed(2)}
                    </p>
                    <p className="text-xs text-muted-foreground">crédito</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
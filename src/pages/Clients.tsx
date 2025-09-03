import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Search, 
  Plus, 
  Eye, 
  CreditCard, 
  Store, 
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Users,
  ShoppingCart
} from "lucide-react";
import { mockClients, mockOrders } from "@/data/mockData";
import type { Client } from "@/types";

const Clients = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [showAddCredit, setShowAddCredit] = useState(false);
  const [creditAmount, setCreditAmount] = useState("");
  const [creditDescription, setCreditDescription] = useState("");

  // Filter clients
  const filteredClients = mockClients.filter(client =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate client statistics
  const getClientStats = (client: Client) => {
    const clientOrders = mockOrders.filter(o => o.clientId === client.id);
    const pendingOrders = clientOrders.filter(o => o.status === 'pending' || o.status === 'processing');
    const totalRevenue = clientOrders.reduce((sum, order) => sum + order.totalAmount, 0);
    
    return {
      totalOrders: clientOrders.length,
      pendingOrders: pendingOrders.length,
      totalRevenue,
      connectedStores: client.shopifyStores.filter(s => s.isConnected).length,
      hasLowCredit: client.credit < 100
    };
  };

  const handleAddCredit = () => {
    if (!selectedClient || !creditAmount) return;
    
    // TODO: Implement credit addition
    console.log("Add credit:", {
      clientId: selectedClient.id,
      amount: parseFloat(creditAmount),
      description: creditDescription
    });
    
    setCreditAmount("");
    setCreditDescription("");
    setShowAddCredit(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Clientes</h1>
          <p className="text-muted-foreground">Gestão de clientes e lojas Shopify</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Novo Cliente
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Pesquisar por nome ou email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
        </CardContent>
      </Card>

      {/* Clients Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredClients.map((client) => {
          const stats = getClientStats(client);

          return (
            <Card key={client.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg text-foreground">{client.name}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">{client.email}</p>
                  </div>
                  {stats.hasLowCredit && (
                    <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0" />
                  )}
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Credit */}
                <div className="flex items-center justify-between p-3 rounded-lg bg-secondary">
                  <div className="flex items-center gap-2">
                    <CreditCard className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Crédito</span>
                  </div>
                  <span className={`font-bold ${stats.hasLowCredit ? 'text-destructive' : 'text-foreground'}`}>
                    €{client.credit.toFixed(2)}
                  </span>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-foreground">{stats.totalOrders}</p>
                      <p className="text-muted-foreground">Encomendas</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Store className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-foreground">{stats.connectedStores}</p>
                      <p className="text-muted-foreground">Lojas</p>
                    </div>
                  </div>
                </div>

                {stats.pendingOrders > 0 && (
                  <div className="p-2 bg-orange-50 dark:bg-orange-950/50 rounded border border-orange-200 dark:border-orange-800">
                    <p className="text-sm text-orange-800 dark:text-orange-200">
                      {stats.pendingOrders} encomendas pendentes
                    </p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        onClick={() => setSelectedClient(client)}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        Ver Detalhes
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Detalhes do Cliente: {client.name}</DialogTitle>
                      </DialogHeader>
                      {selectedClient && (
                        <div className="space-y-6">
                          {/* Client Info */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <Label className="font-medium">Nome</Label>
                              <p className="text-muted-foreground">{selectedClient.name}</p>
                            </div>
                            <div>
                              <Label className="font-medium">Email</Label>
                              <p className="text-muted-foreground">{selectedClient.email}</p>
                            </div>
                            <div>
                              <Label className="font-medium">Crédito Atual</Label>
                              <p className={`font-bold ${getClientStats(selectedClient).hasLowCredit ? 'text-destructive' : 'text-foreground'}`}>
                                €{selectedClient.credit.toFixed(2)}
                              </p>
                            </div>
                            <div>
                              <Label className="font-medium">Taxa Mensal de Armazenamento</Label>
                              <p className="text-muted-foreground">€{selectedClient.monthlyStorageFee.toFixed(2)}</p>
                            </div>
                          </div>

                          {/* Shopify Stores */}
                          <div>
                            <Label className="font-medium text-base">Lojas Shopify</Label>
                            <div className="mt-2 space-y-3">
                              {selectedClient.shopifyStores.map((store) => (
                                <div key={store.id} className="flex items-center justify-between p-3 border border-border rounded-lg">
                                  <div>
                                    <p className="font-medium text-foreground">{store.name}</p>
                                    <p className="text-sm text-muted-foreground">{store.domain}</p>
                                  </div>
                                  <Badge variant={store.isConnected ? "secondary" : "destructive"}>
                                    {store.isConnected ? "Conectado" : "Desconectado"}
                                  </Badge>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Recent Orders */}
                          <div>
                            <Label className="font-medium text-base">Encomendas Recentes</Label>
                            <div className="mt-2 space-y-2 max-h-60 overflow-y-auto">
                              {mockOrders
                                .filter(o => o.clientId === selectedClient.id)
                                .slice(0, 10)
                                .map((order) => (
                                  <div key={order.id} className="flex items-center justify-between p-3 bg-secondary rounded">
                                    <div>
                                      <p className="font-medium text-foreground">{order.orderNumber}</p>
                                      <p className="text-sm text-muted-foreground">
                                        {order.customerName} • {new Date(order.createdAt).toLocaleDateString('pt-PT')}
                                      </p>
                                    </div>
                                    <div className="text-right">
                                      <Badge variant={order.status === 'pending' ? 'secondary' : 'outline'}>
                                        {order.status}
                                      </Badge>
                                      <p className="text-sm font-medium mt-1">€{order.totalAmount.toFixed(2)}</p>
                                    </div>
                                  </div>
                                ))}
                            </div>
                          </div>

                          {/* Credit Actions */}
                          <div className="flex gap-3 pt-4 border-t border-border">
                            <Button 
                              onClick={() => setShowAddCredit(true)}
                              className="flex-1"
                            >
                              <CreditCard className="h-4 w-4 mr-2" />
                              Adicionar Crédito
                            </Button>
                            <Button variant="outline" className="flex-1">
                              <TrendingUp className="h-4 w-4 mr-2" />
                              Ver Histórico
                            </Button>
                          </div>
                        </div>
                      )}
                    </DialogContent>
                  </Dialog>

                  <Button 
                    size="sm"
                    onClick={() => {
                      setSelectedClient(client);
                      setShowAddCredit(true);
                    }}
                  >
                    <CreditCard className="h-4 w-4 mr-1" />
                    Crédito
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Add Credit Dialog */}
      <Dialog open={showAddCredit} onOpenChange={setShowAddCredit}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Adicionar Crédito - {selectedClient?.name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="amount">Montante (€)</Label>
              <Input
                id="amount"
                type="number"
                step="0.01"
                value={creditAmount}
                onChange={(e) => setCreditAmount(e.target.value)}
                placeholder="0.00"
              />
            </div>
            <div>
              <Label htmlFor="description">Descrição</Label>
              <Textarea
                id="description"
                value={creditDescription}
                onChange={(e) => setCreditDescription(e.target.value)}
                placeholder="Motivo da adição de crédito..."
              />
            </div>
            <div className="flex gap-3">
              <Button onClick={handleAddCredit} className="flex-1">
                Adicionar Crédito
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setShowAddCredit(false)}
                className="flex-1"
              >
                Cancelar
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {filteredClients.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Users className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">Nenhum cliente encontrado</h3>
            <p className="text-muted-foreground text-center">
              Não existem clientes que correspondam à pesquisa.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Clients;
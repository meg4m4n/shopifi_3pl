import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { 
  Search, 
  Filter, 
  Eye, 
  Package, 
  Truck, 
  CheckCircle,
  AlertCircle,
  FileText,
  Printer
} from "lucide-react";
import { mockOrders, mockClients } from "@/data/mockData";
import type { Order } from "@/types";

const Orders = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [clientFilter, setClientFilter] = useState<string>("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Filter orders
  const filteredOrders = mockOrders.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customerEmail.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    const matchesClient = clientFilter === "all" || order.clientId === clientFilter;
    
    return matchesSearch && matchesStatus && matchesClient;
  });

  const getStatusBadge = (status: string) => {
    const variants = {
      pending: { variant: 'secondary' as const, icon: AlertCircle },
      processing: { variant: 'default' as const, icon: Package },
      shipped: { variant: 'outline' as const, icon: Truck },
      delivered: { variant: 'secondary' as const, icon: CheckCircle },
      cancelled: { variant: 'destructive' as const, icon: AlertCircle }
    };
    
    const config = variants[status as keyof typeof variants] || variants.pending;
    return config;
  };

  const handleAddTracking = (orderId: string) => {
    // TODO: Implement tracking addition
    console.log("Add tracking for order:", orderId);
  };

  const handleMarkFulfilled = (orderId: string) => {
    // TODO: Implement fulfillment marking
    console.log("Mark order as fulfilled:", orderId);
  };

  const handleGeneratePickList = (orderId: string) => {
    // TODO: Implement pick list generation
    console.log("Generate pick list for order:", orderId);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Encomendas</h1>
          <p className="text-muted-foreground">Gestão de todas as encomendas</p>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Pesquisar por número, cliente ou email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os estados</SelectItem>
                <SelectItem value="pending">Pendente</SelectItem>
                <SelectItem value="processing">Em processamento</SelectItem>
                <SelectItem value="shipped">Enviado</SelectItem>
                <SelectItem value="delivered">Entregue</SelectItem>
                <SelectItem value="cancelled">Cancelado</SelectItem>
              </SelectContent>
            </Select>
            <Select value={clientFilter} onValueChange={setClientFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Cliente" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os clientes</SelectItem>
                {mockClients.map(client => (
                  <SelectItem key={client.id} value={client.id}>
                    {client.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.map((order) => {
          const statusConfig = getStatusBadge(order.status);
          const StatusIcon = statusConfig.icon;
          const client = mockClients.find(c => c.id === order.clientId);

          return (
            <Card key={order.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                  {/* Order Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-foreground">
                        {order.orderNumber}
                      </h3>
                      <Badge variant={statusConfig.variant} className="flex items-center gap-1">
                        <StatusIcon className="h-3 w-3" />
                        {order.status}
                      </Badge>
                      {order.fulfillmentStatus === 'fulfilled' && (
                        <Badge variant="secondary">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Enviado
                        </Badge>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-muted-foreground">
                      <p><span className="font-medium">Cliente:</span> {order.customerName}</p>
                      <p><span className="font-medium">Loja:</span> {client?.name}</p>
                      <p><span className="font-medium">Email:</span> {order.customerEmail}</p>
                      <p><span className="font-medium">Data:</span> {new Date(order.createdAt).toLocaleDateString('pt-PT')}</p>
                    </div>

                    {order.trackingNumber && (
                      <div className="mt-2 p-2 bg-secondary rounded text-sm">
                        <span className="font-medium">Tracking:</span> {order.trackingNumber}
                      </div>
                    )}
                  </div>

                  {/* Order Value & Actions */}
                  <div className="flex flex-col items-end gap-3">
                    <div className="text-right">
                      <p className="text-lg font-bold text-foreground">€{order.totalAmount.toFixed(2)}</p>
                      <p className="text-sm text-muted-foreground">
                        {order.items.length} {order.items.length === 1 ? 'item' : 'itens'}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => setSelectedOrder(order)}
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            Ver
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Detalhes da Encomenda {order.orderNumber}</DialogTitle>
                          </DialogHeader>
                          {selectedOrder && (
                            <div className="space-y-4">
                              {/* Order details content here */}
                              <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                  <Label className="font-medium">Cliente</Label>
                                  <p className="text-muted-foreground">{selectedOrder.customerName}</p>
                                </div>
                                <div>
                                  <Label className="font-medium">Email</Label>
                                  <p className="text-muted-foreground">{selectedOrder.customerEmail}</p>
                                </div>
                                <div>
                                  <Label className="font-medium">Estado</Label>
                                  <Badge variant={getStatusBadge(selectedOrder.status).variant}>
                                    {selectedOrder.status}
                                  </Badge>
                                </div>
                                <div>
                                  <Label className="font-medium">Total</Label>
                                  <p className="text-foreground font-medium">€{selectedOrder.totalAmount.toFixed(2)}</p>
                                </div>
                              </div>

                              <div>
                                <Label className="font-medium">Morada de Envio</Label>
                                <div className="mt-2 p-3 bg-secondary rounded text-sm">
                                  <p>{selectedOrder.shippingAddress.firstName} {selectedOrder.shippingAddress.lastName}</p>
                                  <p>{selectedOrder.shippingAddress.address1}</p>
                                  {selectedOrder.shippingAddress.address2 && (
                                    <p>{selectedOrder.shippingAddress.address2}</p>
                                  )}
                                  <p>{selectedOrder.shippingAddress.zip} {selectedOrder.shippingAddress.city}</p>
                                  <p>{selectedOrder.shippingAddress.country}</p>
                                </div>
                              </div>

                              <div>
                                <Label className="font-medium">Itens</Label>
                                <div className="mt-2 space-y-2">
                                  {selectedOrder.items.map((item) => (
                                    <div key={item.id} className="flex justify-between p-3 bg-secondary rounded text-sm">
                                      <div>
                                        <p className="font-medium">{item.title}</p>
                                        <p className="text-muted-foreground">{item.variant} • SKU: {item.sku}</p>
                                      </div>
                                      <div className="text-right">
                                        <p>Qty: {item.quantity}</p>
                                        <p>€{item.price.toFixed(2)}</p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleGeneratePickList(order.id)}
                      >
                        <FileText className="h-4 w-4 mr-1" />
                        Pick List
                      </Button>

                      {order.fulfillmentStatus !== 'fulfilled' && (
                        <>
                          {!order.trackingNumber && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleAddTracking(order.id)}
                            >
                              <Truck className="h-4 w-4 mr-1" />
                              Tracking
                            </Button>
                          )}
                          
                          <Button
                            size="sm"
                            onClick={() => handleMarkFulfilled(order.id)}
                          >
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Marcar Enviado
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredOrders.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Package className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">Nenhuma encomenda encontrada</h3>
            <p className="text-muted-foreground text-center">
              Não existem encomendas que correspondam aos filtros selecionados.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Orders;
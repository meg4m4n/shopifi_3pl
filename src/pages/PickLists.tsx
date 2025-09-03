import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Search, 
  FileText, 
  Printer, 
  CheckCircle, 
  Clock, 
  Package,
  MapPin,
  Plus
} from "lucide-react";
import { mockPickLists, mockOrders, mockClients } from "@/data/mockData";
import type { PickList } from "@/types";

const PickLists = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedPickList, setSelectedPickList] = useState<PickList | null>(null);

  // Filter pick lists
  const filteredPickLists = mockPickLists.filter(pickList => {
    const matchesSearch = pickList.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pickList.clientName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || pickList.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    const variants = {
      pending: { variant: 'secondary' as const, icon: Clock, text: 'Pendente' },
      in_progress: { variant: 'default' as const, icon: Package, text: 'Em Progresso' },
      completed: { variant: 'outline' as const, icon: CheckCircle, text: 'Completo' }
    };
    
    return variants[status as keyof typeof variants] || variants.pending;
  };

  const handleGeneratePickList = (orderId: string) => {
    // TODO: Generate new pick list for order
    console.log("Generate pick list for order:", orderId);
  };

  const handlePrintPickList = (pickListId: string) => {
    // TODO: Print pick list
    console.log("Print pick list:", pickListId);
  };

  const handleUpdatePickStatus = (pickListId: string, status: string) => {
    // TODO: Update pick list status
    console.log("Update pick list status:", { pickListId, status });
  };

  const handleItemPicked = (pickListId: string, itemSku: string, picked: boolean) => {
    // TODO: Update item picked status
    console.log("Update item picked status:", { pickListId, itemSku, picked });
  };

  // Generate sample pick lists from pending orders
  const pendingOrders = mockOrders.filter(o => o.status === 'pending' || o.status === 'processing');
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Pick Lists</h1>
          <p className="text-muted-foreground">Gestão de listas de picking</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Nova Pick List
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Criar Nova Pick List</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Selecionar Encomenda</label>
                <Select onValueChange={(orderId) => handleGeneratePickList(orderId)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Escolher encomenda pendente..." />
                  </SelectTrigger>
                  <SelectContent>
                    {pendingOrders.map(order => {
                      const client = mockClients.find(c => c.id === order.clientId);
                      return (
                        <SelectItem key={order.id} value={order.id}>
                          {order.orderNumber} - {client?.name} - {order.customerName}
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Pesquisar por número da encomenda ou cliente..."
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
                <SelectItem value="in_progress">Em Progresso</SelectItem>
                <SelectItem value="completed">Completo</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Pick Lists */}
      <div className="space-y-4">
        {filteredPickLists.map((pickList) => {
          const statusConfig = getStatusBadge(pickList.status);
          const StatusIcon = statusConfig.icon;
          
          // Calculate completion percentage
          const totalItems = pickList.items.length;
          const pickedItems = pickList.items.filter(item => item.picked).length;
          const completionPercentage = totalItems > 0 ? Math.round((pickedItems / totalItems) * 100) : 0;

          return (
            <Card key={pickList.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                  {/* Pick List Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-lg font-semibold text-foreground">
                        Pick List - {pickList.orderNumber}
                      </h3>
                      <Badge variant={statusConfig.variant} className="flex items-center gap-1">
                        <StatusIcon className="h-3 w-3" />
                        {statusConfig.text}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-muted-foreground mb-3">
                      <p><span className="font-medium">Cliente:</span> {pickList.clientName}</p>
                      <p><span className="font-medium">Itens:</span> {totalItems}</p>
                      <p><span className="font-medium">Criado:</span> {new Date(pickList.createdAt).toLocaleDateString('pt-PT')}</p>
                      <p><span className="font-medium">Progresso:</span> {pickedItems}/{totalItems} ({completionPercentage}%)</p>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-secondary rounded-full h-2 mb-3">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300" 
                        style={{ width: `${completionPercentage}%` }}
                      />
                    </div>

                    {/* Items Preview */}
                    <div className="space-y-1">
                      {pickList.items.slice(0, 2).map((item, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          <Checkbox 
                            checked={item.picked}
                            onCheckedChange={(checked) => 
                              handleItemPicked(pickList.id, item.sku, checked as boolean)
                            }
                            className="h-4 w-4"
                          />
                          <span className={item.picked ? 'line-through text-muted-foreground' : 'text-foreground'}>
                            {item.quantity}x {item.title} ({item.variant})
                          </span>
                          {item.location && (
                            <Badge variant="outline" className="text-xs">
                              <MapPin className="h-3 w-3 mr-1" />
                              {item.location}
                            </Badge>
                          )}
                        </div>
                      ))}
                      {pickList.items.length > 2 && (
                        <p className="text-xs text-muted-foreground">
                          +{pickList.items.length - 2} mais itens...
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2 lg:w-48">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setSelectedPickList(pickList)}
                          className="w-full"
                        >
                          <FileText className="h-4 w-4 mr-2" />
                          Ver Detalhes
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Pick List - {pickList.orderNumber}</DialogTitle>
                        </DialogHeader>
                        {selectedPickList && (
                          <div className="space-y-4 max-h-96 overflow-y-auto">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                              <div>
                                <label className="font-medium">Cliente</label>
                                <p className="text-muted-foreground">{selectedPickList.clientName}</p>
                              </div>
                              <div>
                                <label className="font-medium">Estado</label>
                                <Badge variant={getStatusBadge(selectedPickList.status).variant}>
                                  {getStatusBadge(selectedPickList.status).text}
                                </Badge>
                              </div>
                            </div>

                            <div>
                              <label className="font-medium">Itens para Picking</label>
                              <div className="mt-2 space-y-2">
                                {selectedPickList.items.map((item, index) => (
                                  <div key={index} className="flex items-center gap-3 p-3 border border-border rounded">
                                    <Checkbox 
                                      checked={item.picked}
                                      onCheckedChange={(checked) => 
                                        handleItemPicked(selectedPickList.id, item.sku, checked as boolean)
                                      }
                                    />
                                    <div className="flex-1">
                                      <p className={`font-medium ${item.picked ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                                        {item.quantity}x {item.title}
                                      </p>
                                      <p className="text-sm text-muted-foreground">
                                        {item.variant} • SKU: {item.sku}
                                      </p>
                                    </div>
                                    {item.location && (
                                      <Badge variant="outline">
                                        <MapPin className="h-3 w-3 mr-1" />
                                        {item.location}
                                      </Badge>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div className="flex gap-3 pt-4 border-t border-border">
                              <Button 
                                onClick={() => handleUpdatePickStatus(selectedPickList.id, 'in_progress')}
                                disabled={selectedPickList.status === 'completed'}
                              >
                                Iniciar Picking
                              </Button>
                              <Button 
                                variant="outline"
                                onClick={() => handleUpdatePickStatus(selectedPickList.id, 'completed')}
                                disabled={selectedPickList.status === 'completed'}
                              >
                                Marcar Completo
                              </Button>
                            </div>
                          </div>
                        )}
                      </DialogContent>
                    </Dialog>

                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handlePrintPickList(pickList.id)}
                      className="w-full"
                    >
                      <Printer className="h-4 w-4 mr-2" />
                      Imprimir
                    </Button>

                    {pickList.status !== 'completed' && (
                      <Button 
                        size="sm"
                        onClick={() => handleUpdatePickStatus(pickList.id, 'in_progress')}
                        className="w-full"
                      >
                        {pickList.status === 'pending' ? 'Iniciar' : 'Continuar'}
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredPickLists.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FileText className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">Nenhuma pick list encontrada</h3>
            <p className="text-muted-foreground text-center">
              Não existem pick lists que correspondam aos filtros selecionados.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default PickLists;
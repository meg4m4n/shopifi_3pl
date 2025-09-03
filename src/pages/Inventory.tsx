import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Search, 
  Package, 
  AlertTriangle, 
  TrendingDown, 
  Store, 
  BarChart3,
  RefreshCw,
  Download
} from "lucide-react";
import { mockProducts, mockClients } from "@/data/mockData";

const Inventory = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [storeFilter, setStoreFilter] = useState<string>("all");
  const [stockFilter, setStockFilter] = useState<string>("all");

  // Get all variants from all products for inventory view
  const allVariants = mockProducts.flatMap(product => 
    product.variants.map(variant => ({
      ...variant,
      productTitle: product.title,
      storeId: product.storeId,
      storeName: mockClients.find(client => 
        client.shopifyStores.some(store => store.id === product.storeId)
      )?.shopifyStores.find(store => store.id === product.storeId)?.name || 'Unknown Store',
      clientName: mockClients.find(client => 
        client.shopifyStores.some(store => store.id === product.storeId)
      )?.name || 'Unknown Client'
    }))
  );

  // Filter variants
  const filteredVariants = allVariants.filter(variant => {
    const matchesSearch = variant.productTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         variant.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         variant.sku.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStore = storeFilter === "all" || variant.storeId === storeFilter;
    
    const matchesStock = stockFilter === "all" || 
                        (stockFilter === "low" && variant.inventoryQuantity <= 5) ||
                        (stockFilter === "out" && variant.inventoryQuantity === 0) ||
                        (stockFilter === "available" && variant.inventoryQuantity > 5);
    
    return matchesSearch && matchesStore && matchesStock;
  });

  const getStockStatus = (quantity: number) => {
    if (quantity === 0) {
      return { variant: 'destructive' as const, text: 'Esgotado', icon: AlertTriangle };
    } else if (quantity <= 5) {
      return { variant: 'secondary' as const, text: 'Stock Baixo', icon: TrendingDown };
    } else {
      return { variant: 'outline' as const, text: 'Em Stock', icon: Package };
    }
  };

  // Calculate statistics
  const totalProducts = allVariants.length;
  const outOfStock = allVariants.filter(v => v.inventoryQuantity === 0).length;
  const lowStock = allVariants.filter(v => v.inventoryQuantity > 0 && v.inventoryQuantity <= 5).length;
  const totalValue = allVariants.reduce((sum, variant) => sum + (variant.price * variant.inventoryQuantity), 0);

  // Get unique stores for filter
  const uniqueStores = Array.from(new Set(allVariants.map(v => v.storeId)))
    .map(storeId => {
      const variant = allVariants.find(v => v.storeId === storeId);
      return {
        id: storeId,
        name: variant?.storeName || 'Unknown Store'
      };
    });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Inventário</h1>
          <p className="text-muted-foreground">Gestão de stock de produtos</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Sincronizar
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total de Produtos
            </CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{totalProducts}</div>
            <p className="text-xs text-muted-foreground">
              Variantes únicas
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Produtos Esgotados
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{outOfStock}</div>
            <p className="text-xs text-muted-foreground">
              Necessitam reposição
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Stock Baixo
            </CardTitle>
            <TrendingDown className="h-4 w-4 text-secondary-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-secondary-foreground">{lowStock}</div>
            <p className="text-xs text-muted-foreground">
              ≤ 5 unidades
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Valor do Stock
            </CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">€{totalValue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              Valor total estimado
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Pesquisar por produto, variante ou SKU..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <Select value={storeFilter} onValueChange={setStoreFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Loja" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as lojas</SelectItem>
                {uniqueStores.map(store => (
                  <SelectItem key={store.id} value={store.id}>
                    {store.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={stockFilter} onValueChange={setStockFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Stock" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="available">Em Stock</SelectItem>
                <SelectItem value="low">Stock Baixo</SelectItem>
                <SelectItem value="out">Esgotado</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Inventory Table */}
      <Card>
        <CardHeader>
          <CardTitle>Produtos ({filteredVariants.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredVariants.map((variant) => {
              const stockStatus = getStockStatus(variant.inventoryQuantity);
              const StatusIcon = stockStatus.icon;

              return (
                <div key={variant.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-secondary/50 transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-medium text-foreground">
                        {variant.productTitle} - {variant.title}
                      </h3>
                      <Badge variant={stockStatus.variant} className="flex items-center gap-1">
                        <StatusIcon className="h-3 w-3" />
                        {stockStatus.text}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-sm text-muted-foreground">
                      <p><span className="font-medium">SKU:</span> {variant.sku}</p>
                      <p><span className="font-medium">Cliente:</span> {variant.clientName}</p>
                      <p><span className="font-medium">Loja:</span> {variant.storeName}</p>
                      <p><span className="font-medium">Preço:</span> €{variant.price.toFixed(2)}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className={`text-lg font-bold ${
                        variant.inventoryQuantity === 0 ? 'text-destructive' :
                        variant.inventoryQuantity <= 5 ? 'text-secondary-foreground' :
                        'text-foreground'
                      }`}>
                        {variant.inventoryQuantity}
                      </p>
                      <p className="text-xs text-muted-foreground">unidades</p>
                    </div>
                    
                    <div className="text-right">
                      <p className="font-medium text-foreground">
                        €{(variant.price * variant.inventoryQuantity).toFixed(2)}
                      </p>
                      <p className="text-xs text-muted-foreground">valor total</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredVariants.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12">
              <Package className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">Nenhum produto encontrado</h3>
              <p className="text-muted-foreground text-center">
                Não existem produtos que correspondam aos filtros selecionados.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Inventory;
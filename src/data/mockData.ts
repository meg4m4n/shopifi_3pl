import type { Client, Order, Product, PickList, CreditTransaction, ActivityLog } from '@/types';

export const mockClients: Client[] = [
  {
    id: '1',
    name: 'Loja da Maria',
    email: 'maria@lojamaria.pt',
    credit: 2500.50,
    monthlyStorageFee: 150.00,
    shopifyStores: [
      {
        id: 'store1',
        name: 'Loja da Maria Principal',
        domain: 'lojamaria.myshopify.com',
        clientId: '1',
        apiKey: 'sk_test_***',
        isConnected: true
      }
    ],
    createdAt: new Date('2024-01-15')
  },
  {
    id: '2',
    name: 'Fashion Store PT',
    email: 'info@fashionstorept.com',
    credit: 1200.00,
    monthlyStorageFee: 200.00,
    shopifyStores: [
      {
        id: 'store2',
        name: 'Fashion Store',
        domain: 'fashionstorept.myshopify.com',
        clientId: '2',
        apiKey: 'sk_test_***',
        isConnected: true
      },
      {
        id: 'store3',
        name: 'Fashion Outlet',
        domain: 'fashionoutlet.myshopify.com',
        clientId: '2',
        apiKey: 'sk_test_***',
        isConnected: false
      }
    ],
    createdAt: new Date('2024-02-01')
  },
  {
    id: '3',
    name: 'Tech Gadgets',
    email: 'orders@techgadgets.pt',
    credit: -50.00,
    monthlyStorageFee: 100.00,
    shopifyStores: [
      {
        id: 'store4',
        name: 'Tech Gadgets Store',
        domain: 'techgadgets.myshopify.com',
        clientId: '3',
        apiKey: 'sk_test_***',
        isConnected: true
      }
    ],
    createdAt: new Date('2024-01-10')
  }
];

export const mockOrders: Order[] = [
  {
    id: '1001',
    shopifyOrderId: 'gid://shopify/Order/5678901234',
    orderNumber: '#1001',
    clientId: '1',
    storeId: 'store1',
    storeName: 'Loja da Maria Principal',
    customerName: 'João Silva',
    customerEmail: 'joao@email.com',
    status: 'processing',
    fulfillmentStatus: 'unfulfilled',
    totalAmount: 89.90,
    currency: 'EUR',
    shippingCost: 4.90,
    internalShippingCost: 3.50,
    items: [
      {
        id: 'item1',
        productId: 'prod1',
        variantId: 'var1',
        title: 'T-shirt Azul',
        variant: 'M / Azul',
        sku: 'TSH-AZUL-M',
        quantity: 2,
        price: 42.50,
        picked: false
      }
    ],
    shippingAddress: {
      firstName: 'João',
      lastName: 'Silva',
      address1: 'Rua das Flores, 123',
      city: 'Lisboa',
      province: 'Lisboa',
      country: 'Portugal',
      zip: '1200-123',
      phone: '+351 912345678'
    },
    createdAt: new Date('2024-12-01T10:30:00'),
    updatedAt: new Date('2024-12-01T10:30:00')
  },
  {
    id: '1002',
    shopifyOrderId: 'gid://shopify/Order/5678901235',
    orderNumber: '#1002',
    clientId: '2',
    storeId: 'store2',
    storeName: 'Fashion Store',
    customerName: 'Ana Costa',
    customerEmail: 'ana@email.com',
    status: 'shipped',
    fulfillmentStatus: 'fulfilled',
    totalAmount: 156.80,
    currency: 'EUR',
    shippingCost: 6.80,
    internalShippingCost: 5.20,
    items: [
      {
        id: 'item2',
        productId: 'prod2',
        variantId: 'var2',
        title: 'Vestido Preto',
        variant: 'L / Preto',
        sku: 'VES-PRETO-L',
        quantity: 1,
        price: 150.00,
        picked: true
      }
    ],
    shippingAddress: {
      firstName: 'Ana',
      lastName: 'Costa',
      address1: 'Av. da República, 456',
      city: 'Porto',
      province: 'Porto',
      country: 'Portugal',
      zip: '4000-456'
    },
    trackingNumber: 'CP123456789PT',
    trackingUrl: 'https://www.ctt.pt/feapl_2/app/open/postalObjectSearch.jspx?lang=01&objects=CP123456789PT',
    createdAt: new Date('2024-11-28T14:20:00'),
    updatedAt: new Date('2024-11-30T09:15:00')
  },
  {
    id: '1003',
    shopifyOrderId: 'gid://shopify/Order/5678901236',
    orderNumber: '#1003',
    clientId: '3',
    storeId: 'store4',
    storeName: 'Tech Gadgets Store',
    customerName: 'Pedro Santos',
    customerEmail: 'pedro@email.com',
    status: 'pending',
    fulfillmentStatus: 'unfulfilled',
    totalAmount: 299.99,
    currency: 'EUR',
    shippingCost: 9.99,
    internalShippingCost: 7.50,
    items: [
      {
        id: 'item3',
        productId: 'prod3',
        variantId: 'var3',
        title: 'Smartphone XYZ',
        variant: '128GB / Preto',
        sku: 'PHONE-XYZ-128-BLK',
        quantity: 1,
        price: 290.00,
        picked: false
      }
    ],
    shippingAddress: {
      firstName: 'Pedro',
      lastName: 'Santos',
      address1: 'Rua Nova, 789',
      city: 'Braga',
      province: 'Braga',
      country: 'Portugal',
      zip: '4700-789'
    },
    createdAt: new Date('2024-12-02T16:45:00'),
    updatedAt: new Date('2024-12-02T16:45:00')
  }
];

export const mockProducts: Product[] = [
  {
    id: 'prod1',
    title: 'T-shirt Básica',
    storeId: 'store1',
    variants: [
      {
        id: 'var1',
        title: 'M / Azul',
        sku: 'TSH-AZUL-M',
        inventoryQuantity: 15,
        price: 42.50
      },
      {
        id: 'var1b',
        title: 'L / Azul',
        sku: 'TSH-AZUL-L',
        inventoryQuantity: 8,
        price: 42.50
      }
    ]
  },
  {
    id: 'prod2',
    title: 'Vestido Elegante',
    storeId: 'store2',
    variants: [
      {
        id: 'var2',
        title: 'L / Preto',
        sku: 'VES-PRETO-L',
        inventoryQuantity: 3,
        price: 150.00
      }
    ]
  },
  {
    id: 'prod3',
    title: 'Smartphone XYZ',
    storeId: 'store4',
    variants: [
      {
        id: 'var3',
        title: '128GB / Preto',
        sku: 'PHONE-XYZ-128-BLK',
        inventoryQuantity: 12,
        price: 290.00
      }
    ]
  }
];

export const mockPickLists: PickList[] = [
  {
    id: 'pick1',
    orderId: '1001',
    orderNumber: '#1001',
    clientName: 'Loja da Maria',
    items: [
      {
        sku: 'TSH-AZUL-M',
        title: 'T-shirt Azul',
        variant: 'M / Azul',
        quantity: 2,
        location: 'A1-B2',
        picked: false
      }
    ],
    status: 'pending',
    createdAt: new Date('2024-12-01T10:35:00')
  }
];

export const mockCreditTransactions: CreditTransaction[] = [
  {
    id: 'trans1',
    clientId: '1',
    type: 'credit',
    amount: 1000.00,
    description: 'Depósito inicial',
    createdAt: new Date('2024-11-15T09:00:00')
  },
  {
    id: 'trans2',
    clientId: '1',
    type: 'debit',
    amount: 150.00,
    description: 'Taxa de armazenamento - Novembro 2024',
    createdAt: new Date('2024-12-01T00:00:00')
  },
  {
    id: 'trans3',
    clientId: '1',
    type: 'debit',
    amount: 3.50,
    description: 'Custo de envio - Encomenda #1001',
    orderId: '1001',
    createdAt: new Date('2024-12-01T10:30:00')
  },
  {
    id: 'trans4',
    clientId: '2',
    type: 'debit',
    amount: 5.20,
    description: 'Custo de envio - Encomenda #1002',
    orderId: '1002',
    createdAt: new Date('2024-11-28T14:20:00')
  },
  {
    id: 'trans5',
    clientId: '3',
    type: 'debit',
    amount: 100.00,
    description: 'Taxa de armazenamento - Novembro 2024',
    createdAt: new Date('2024-12-01T00:00:00')
  }
];

export const mockActivityLog: ActivityLog[] = [
  {
    id: 'act1',
    clientId: '1',
    orderId: '1001',
    action: 'order_created',
    description: 'Nova encomenda #1001 recebida',
    userId: 'admin',
    userName: 'Administrador',
    createdAt: new Date('2024-12-01T10:30:00')
  },
  {
    id: 'act2',
    clientId: '2',
    orderId: '1002',
    action: 'tracking_added',
    description: 'Tracking CP123456789PT adicionado à encomenda #1002',
    userId: 'admin',
    userName: 'Administrador',
    createdAt: new Date('2024-11-30T09:15:00')
  },
  {
    id: 'act3',
    clientId: '2',
    orderId: '1002',
    action: 'order_fulfilled',
    description: 'Encomenda #1002 marcada como enviada',
    userId: 'admin',
    userName: 'Administrador',
    createdAt: new Date('2024-11-30T09:16:00')
  }
];
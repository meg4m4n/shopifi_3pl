export interface Client {
  id: string;
  name: string;
  email: string;
  credit: number;
  monthlyStorageFee: number;
  shopifyStores: ShopifyStore[];
  createdAt: Date;
}

export interface ShopifyStore {
  id: string;
  name: string;
  domain: string;
  clientId: string;
  apiKey: string;
  isConnected: boolean;
}

export interface Order {
  id: string;
  shopifyOrderId: string;
  orderNumber: string;
  clientId: string;
  storeId: string;
  storeName: string;
  customerName: string;
  customerEmail: string;
  status: OrderStatus;
  fulfillmentStatus: FulfillmentStatus;
  totalAmount: number;
  currency: string;
  shippingCost: number;
  internalShippingCost: number;
  items: OrderItem[];
  shippingAddress: Address;
  trackingNumber?: string;
  trackingUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItem {
  id: string;
  productId: string;
  variantId: string;
  title: string;
  variant: string;
  sku: string;
  quantity: number;
  price: number;
  picked?: boolean;
}

export interface Address {
  firstName: string;
  lastName: string;
  company?: string;
  address1: string;
  address2?: string;
  city: string;
  province: string;
  country: string;
  zip: string;
  phone?: string;
}

export interface Product {
  id: string;
  title: string;
  variants: ProductVariant[];
  storeId: string;
}

export interface ProductVariant {
  id: string;
  title: string;
  sku: string;
  inventoryQuantity: number;
  price: number;
}

export interface PickList {
  id: string;
  orderId: string;
  orderNumber: string;
  clientName: string;
  items: PickListItem[];
  status: 'pending' | 'in_progress' | 'completed';
  createdAt: Date;
}

export interface PickListItem {
  sku: string;
  title: string;
  variant: string;
  quantity: number;
  location?: string;
  picked: boolean;
}

export interface CreditTransaction {
  id: string;
  clientId: string;
  type: 'debit' | 'credit';
  amount: number;
  description: string;
  orderId?: string;
  createdAt: Date;
}

export interface ActivityLog {
  id: string;
  clientId?: string;
  orderId?: string;
  action: string;
  description: string;
  userId: string;
  userName: string;
  createdAt: Date;
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
export type FulfillmentStatus = 'unfulfilled' | 'partial' | 'fulfilled';
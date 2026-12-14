export type MenuCategory =
  | 'Semua'
  | 'Sarapan'
  | 'Makanan Utama'
  | 'Kopi & Minuman'
  | 'Dessert';

export type SvgDishType = 'bubur' | 'sambal-matah' | 'es-leci' | 'klepon-cake';

export interface VariantGroup {
  name: string;
  options: string[];
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: Exclude<MenuCategory, 'Semua'>;
  price: number;
  prepMinutes: number;
  image?: string;
  svgType?: SvgDishType;
  isSoldOut?: boolean;
  isHighlight?: boolean;
  variants: VariantGroup[];
}

export interface TablePreset {
  code: string;
  zone: string;
  shortNote: string;
}

export interface CartItem {
  cartKey: string;
  menuItemId: string;
  name: string;
  price: number;
  image?: string;
  svgType?: SvgDishType;
  selectedVariants: Record<string, string>;
  note: string;
  quantity: number;
  prepMinutes: number;
}

export type PaymentMethod = 'kasir' | 'qris';

export type OrderStatus = 'Diproses' | 'Siap Antar' | 'Selesai';

export interface Order {
  id: string;
  queueNumber: string;
  tableCode: string;
  tableZone: string;
  items: CartItem[];
  totalAmount: number;
  paymentMethod: PaymentMethod;
  isPaid: boolean;
  status: OrderStatus;
  estimatedMinutes: number;
  createdAt: string;
}

export type DemoViewMode = 'guest' | 'kitchen';

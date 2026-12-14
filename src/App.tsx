import { useCallback, useEffect, useState } from 'react';
import {
  CartItem,
  DemoViewMode,
  MenuItem,
  Order,
  OrderStatus,
  PaymentMethod,
} from './types/resto';
import {
  MENU_ITEMS,
  TABLE_PRESETS,
  detectZoneFromTable,
} from './data/menuData';
import { DemoTopBar } from './components/DemoTopBar';
import { GuestView } from './components/GuestView';
import { KitchenCashierView } from './components/KitchenCashierView';

const ORDERS_STORAGE_KEY = 'selma_banjar_orders_v1';
const QUEUE_SEQ_STORAGE_KEY = 'selma_banjar_queue_seq_v1';
const CART_STORAGE_KEY = 'selma_banjar_cart_v1';

function getInitialTableFromUrl(): string {
  if (typeof window === 'undefined') return 'Rooftop-01';
  const params = new URLSearchParams(window.location.search);
  const mejaParam = params.get('meja')?.trim();
  return mejaParam && mejaParam.length > 0 ? mejaParam : 'Rooftop-01';
}

function readStoredOrders(): Order[] {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readStoredCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function getNextQueueNumber(): string {
  try {
    const current = Number(localStorage.getItem(QUEUE_SEQ_STORAGE_KEY) || '0');
    const next = current + 1;
    localStorage.setItem(QUEUE_SEQ_STORAGE_KEY, String(next));
    return `#SLM-${String(next).padStart(3, '0')}`;
  } catch {
    return `#SLM-${String(Math.floor(100 + Math.random() * 900))}`;
  }
}

function buildCartKey(
  menuItemId: string,
  selectedVariants: Record<string, string>,
  note: string
): string {
  const sortedVariants = Object.entries(selectedVariants)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}:${v}`)
    .join('|');
  return `${menuItemId}__${sortedVariants}__${note.trim().toLowerCase()}`;
}

export default function App() {
  const [viewMode, setViewMode] = useState<DemoViewMode>('guest');
  const [activeTable, setActiveTable] = useState<string>(getInitialTableFromUrl);
  const [cart, setCart] = useState<CartItem[]>(readStoredCart);
  const [orders, setOrders] = useState<Order[]>(readStoredOrders);
  const [latestGuestOrderId, setLatestGuestOrderId] = useState<string | null>(
    () => {
      const existing = readStoredOrders();
      return existing.length > 0 ? existing[0].id : null;
    }
  );

  const activeZone = detectZoneFromTable(activeTable);

  // Persist cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  // Persist orders to localStorage
  const saveOrders = useCallback((updater: (prev: Order[]) => Order[]) => {
    setOrders((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  }, []);

  // Cross-tab real-time synchronization via storage event
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === ORDERS_STORAGE_KEY && event.newValue) {
        try {
          const parsed = JSON.parse(event.newValue);
          if (Array.isArray(parsed)) {
            setOrders(parsed);
          }
        } catch {
          // ignore malformed storage data
        }
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const handleChangeTable = (tableCode: string) => {
    setActiveTable(tableCode);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('meja', tableCode);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // ignore history errors
    }
  };

  const handleAddToCart = (
    item: MenuItem,
    selectedVariants: Record<string, string>,
    note: string,
    quantity: number
  ) => {
    const cartKey = buildCartKey(item.id, selectedVariants, note);
    setCart((prev) => {
      const existing = prev.find((c) => c.cartKey === cartKey);
      if (existing) {
        return prev.map((c) =>
          c.cartKey === cartKey
            ? { ...c, quantity: c.quantity + quantity }
            : c
        );
      }
      return [
        ...prev,
        {
          cartKey,
          menuItemId: item.id,
          name: item.name,
          price: item.price,
          image: item.image,
          svgType: item.svgType,
          selectedVariants,
          note,
          quantity,
          prepMinutes: item.prepMinutes,
        },
      ];
    });
  };

  const handleQuickAddUpsell = (item: MenuItem) => {
    const defaults: Record<string, string> = {};
    item.variants.forEach((group) => {
      if (group.options.length > 0) {
        defaults[group.name] = group.options[0];
      }
    });
    handleAddToCart(item, defaults, '', 1);
  };

  const handleUpdateCartQty = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) =>
          c.cartKey === cartKey ? { ...c, quantity: c.quantity + delta } : c
        )
        .filter((c) => c.quantity > 0)
    );
  };

  const handleCreateOrder = (paymentMethod: PaymentMethod): Order => {
    const totalAmount = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const maxPrep = cart.reduce(
      (max, item) => Math.max(max, item.prepMinutes),
      10
    );
    const newOrder: Order = {
      id: `ord-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      queueNumber: getNextQueueNumber(),
      tableCode: activeTable,
      tableZone: activeZone,
      items: cart,
      totalAmount,
      paymentMethod,
      isPaid: paymentMethod === 'qris',
      status: 'Diproses',
      estimatedMinutes: maxPrep,
      createdAt: new Date().toISOString(),
    };

    saveOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setLatestGuestOrderId(newOrder.id);
    return newOrder;
  };

  const handleAdvanceOrderStatus = (
    orderId: string,
    nextStatus: OrderStatus
  ) => {
    saveOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: nextStatus } : order
      )
    );
  };

  const handleToggleOrderPaid = (orderId: string) => {
    saveOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, isPaid: !order.isPaid } : order
      )
    );
  };

  const handleSeedSampleOrder = () => {
    const preset =
      TABLE_PRESETS[Math.floor(Math.random() * TABLE_PRESETS.length)];
    const nasiGoreng = MENU_ITEMS[0];
    const kopiAren = MENU_ITEMS[2];
    const pisang = MENU_ITEMS[8];

    const sampleItems: CartItem[] = [
      {
        cartKey: `${nasiGoreng.id}__sample`,
        menuItemId: nasiGoreng.id,
        name: nasiGoreng.name,
        price: nasiGoreng.price,
        image: nasiGoreng.image,
        selectedVariants: { 'Level Pedas': 'Sedang' },
        note: 'Telur setengah matang, tanpa seledri',
        quantity: 1,
        prepMinutes: nasiGoreng.prepMinutes,
      },
      {
        cartKey: `${kopiAren.id}__sample`,
        menuItemId: kopiAren.id,
        name: kopiAren.name,
        price: kopiAren.price,
        image: kopiAren.image,
        selectedVariants: { Penyajian: 'Ice', 'Tingkat Manis': 'Less Sugar' },
        note: 'Es batu sedikit',
        quantity: 2,
        prepMinutes: kopiAren.prepMinutes,
      },
      {
        cartKey: `${pisang.id}__sample`,
        menuItemId: pisang.id,
        name: pisang.name,
        price: pisang.price,
        image: pisang.image,
        selectedVariants: { Topping: 'Keju Karamel' },
        note: '',
        quantity: 1,
        prepMinutes: pisang.prepMinutes,
      },
    ];

    const totalAmount = sampleItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const sampleOrder: Order = {
      id: `ord-${Date.now()}-sample`,
      queueNumber: getNextQueueNumber(),
      tableCode: preset.code,
      tableZone: preset.zone,
      items: sampleItems,
      totalAmount,
      paymentMethod: Math.random() > 0.4 ? 'qris' : 'kasir',
      isPaid: true,
      status: 'Diproses',
      estimatedMinutes: 15,
      createdAt: new Date().toISOString(),
    };

    saveOrders((prev) => [sampleOrder, ...prev]);
  };

  const handleClearOrders = () => {
    saveOrders(() => []);
    setLatestGuestOrderId(null);
    try {
      localStorage.removeItem(QUEUE_SEQ_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const activeOrderCount = orders.filter(
    (o) => o.status !== 'Selesai'
  ).length;
  const latestGuestOrder =
    orders.find((o) => o.id === latestGuestOrderId) || null;

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2C1E16] flex flex-col">
      <DemoTopBar
        viewMode={viewMode}
        onChangeViewMode={setViewMode}
        activeTable={activeTable}
        onChangeTable={handleChangeTable}
        activeOrderCount={activeOrderCount}
      />

      <div className="flex-1">
        {viewMode === 'guest' ? (
          <GuestView
            tableCode={activeTable}
            tableZone={activeZone}
            cart={cart}
            onAddToCart={handleAddToCart}
            onUpdateCartQty={handleUpdateCartQty}
            onQuickAddUpsell={handleQuickAddUpsell}
            onCreateOrder={handleCreateOrder}
            latestGuestOrder={latestGuestOrder}
          />
        ) : (
          <KitchenCashierView
            orders={orders}
            onAdvanceStatus={handleAdvanceOrderStatus}
            onTogglePaid={handleToggleOrderPaid}
            onSeedSampleOrder={handleSeedSampleOrder}
            onClearOrders={handleClearOrders}
            onSwitchToGuest={() => setViewMode('guest')}
          />
        )}
      </div>
    </div>
  );
}

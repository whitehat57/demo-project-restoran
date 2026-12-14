import React, { useMemo, useState } from 'react';
import {
  MapPin,
  Search,
  ShoppingBag,
  X,
  Plus,
  Receipt,
  Clock,
  ChevronRight,
} from 'lucide-react';
import {
  CartItem,
  MenuCategory,
  MenuItem,
  Order,
  PaymentMethod,
} from '../types/resto';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  UPSELL_MENU_IDS,
  formatRupiah,
} from '../data/menuData';
import { MenuVisual } from './MenuVisual';
import { ItemDetailModal } from './ItemDetailModal';
import { CheckoutDrawer } from './CheckoutDrawer';
import { QrisPaymentModal } from './QrisPaymentModal';
import { OrderReceiptModal } from './OrderReceiptModal';

interface GuestViewProps {
  tableCode: string;
  tableZone: string;
  cart: CartItem[];
  onAddToCart: (
    item: MenuItem,
    selectedVariants: Record<string, string>,
    note: string,
    quantity: number
  ) => void;
  onUpdateCartQty: (cartKey: string, delta: number) => void;
  onQuickAddUpsell: (item: MenuItem) => void;
  onCreateOrder: (paymentMethod: PaymentMethod) => Order;
  latestGuestOrder: Order | null;
}

export const GuestView: React.FC<GuestViewProps> = ({
  tableCode,
  tableZone,
  cart,
  onAddToCart,
  onUpdateCartQty,
  onQuickAddUpsell,
  onCreateOrder,
  latestGuestOrder,
}) => {
  const [selectedCategory, setSelectedCategory] =
    useState<MenuCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeItem, setActiveItem] = useState<MenuItem | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isQrisOpen, setIsQrisOpen] = useState(false);
  const [receiptOrderId, setReceiptOrderId] = useState<string | null>(null);

  const filteredMenu = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'Semua' || item.category === selectedCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const upsellItems = useMemo(
    () =>
      UPSELL_MENU_IDS.map((id) => MENU_ITEMS.find((m) => m.id === id)).filter(
        (m): m is MenuItem => Boolean(m && !m.isSoldOut)
      ),
    []
  );

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalCartAmount = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const handleSubmitOrderRequest = (paymentMethod: PaymentMethod) => {
    if (paymentMethod === 'qris') {
      setIsQrisOpen(true);
    } else {
      const created = onCreateOrder('kasir');
      setIsCheckoutOpen(false);
      setReceiptOrderId(created.id);
    }
  };

  const handleConfirmQrisPaid = () => {
    const created = onCreateOrder('qris');
    setIsQrisOpen(false);
    setIsCheckoutOpen(false);
    setReceiptOrderId(created.id);
  };

  const activeReceiptOrder =
    receiptOrderId && latestGuestOrder?.id === receiptOrderId
      ? latestGuestOrder
      : null;

  return (
    <div className="w-full md:py-6 md:px-4">
      <div className="w-full md:max-w-[420px] md:mx-auto bg-[#FAF7F2] min-h-[calc(100vh-54px)] md:min-h-[780px] md:rounded-[28px] md:border md:border-[#E6DDD0] md:shadow-xl flex flex-col relative">
        {/* Sticky Header */}
        <header className="sticky top-0 z-30 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E6DDD0] px-4 pt-3 pb-2.5 md:rounded-t-[28px]">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-extrabold tracking-tight text-[#2C1E16] truncate">
                SELMA Resto &amp; Cafe
              </h1>
              <p className="text-[11px] text-[#6E5648] truncate">
                Kota Banjar · Self-Order QR
              </p>
            </div>

            <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#2C1E16] text-[#FAF7F2] shrink-0 max-w-[165px]">
              <MapPin className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
              <span className="text-xs font-semibold truncate">
                Meja {tableCode}
              </span>
            </div>
          </div>

          <div className="mt-2.5 relative">
            <Search className="w-4 h-4 text-[#8C7465] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari menu, kopi aren, iga bakar..."
              aria-label="Cari menu restoran"
              className="w-full min-h-[40px] pl-9 pr-9 py-1.5 rounded-xl bg-white border border-[#E6DDD0] text-sm text-[#2C1E16] placeholder:text-[#9A8577] focus:outline-none focus:border-[#B45309]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Hapus pencarian"
                className="w-9 h-9 absolute right-0.5 top-1/2 -translate-y-1/2 flex items-center justify-center text-[#6E5648] hover:text-[#2C1E16] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </header>

        {/* Zone info & active order strip */}
        <div className="px-4 pt-3 space-y-2.5">
          <div className="flex items-center justify-between text-xs text-[#6E5648] px-0.5">
            <span>
              Area: <strong className="text-[#2C1E16]">{tableZone}</strong>
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#B45309]" />
              <span>Harga Nett</span>
            </span>
          </div>

          {latestGuestOrder && (
            <button
              type="button"
              onClick={() => setReceiptOrderId(latestGuestOrder.id)}
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-2xl bg-[#2C1E16] text-[#FAF7F2] flex items-center justify-between gap-2 text-left hover:bg-[#3A281E] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Receipt className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold truncate">
                    Pesanan{' '}
                    <span className="font-mono text-[#FCD34D]">
                      {latestGuestOrder.queueNumber}
                    </span>{' '}
                    · {latestGuestOrder.status}
                  </p>
                  <p className="text-[11px] text-[#E6DDD0]/80 truncate">
                    Ketuk untuk lihat struk &amp; status dapur
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#E6DDD0] shrink-0" />
            </button>
          )}
        </div>

        {/* Horizontal Category Filter */}
        <nav
          aria-label="Filter kategori menu"
          className="px-4 pt-3 pb-2 flex items-center gap-2 overflow-x-auto no-scrollbar"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#B45309] text-white shadow-sm'
                    : 'bg-white text-[#5C473B] border border-[#E6DDD0] hover:border-[#B45309] hover:text-[#2C1E16]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </nav>

        {/* Menu List */}
        <main
          className={`flex-1 px-4 pt-2 ${
            totalCartItems > 0 ? 'pb-24' : 'pb-8'
          }`}
        >
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-sm font-bold text-[#2C1E16]">
              {selectedCategory === 'Semua' ? 'Daftar Menu' : selectedCategory}
            </h2>
            <span className="text-xs text-[#6E5648] tabular-nums">
              {filteredMenu.length} hidangan
            </span>
          </div>

          {filteredMenu.length === 0 ? (
            <div className="py-12 px-4 text-center bg-white rounded-2xl border border-[#E6DDD0] space-y-2">
              <p className="text-sm font-semibold text-[#2C1E16]">
                Menu tidak ditemukan
              </p>
              <p className="text-xs text-[#6E5648]">
                Coba kata kunci lain atau pilih kategori Semua.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('Semua');
                }}
                className="mt-2 min-h-[40px] px-4 py-1.5 rounded-xl bg-[#FAF7F2] border border-[#D8CBB8] text-xs font-semibold text-[#2C1E16] cursor-pointer"
              >
                Tampilkan Semua Menu
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredMenu.map((item) => {
                const soldOut = Boolean(item.isSoldOut);
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={soldOut}
                    onClick={() => {
                      if (!soldOut) setActiveItem(item);
                    }}
                    className={`group w-full text-left p-3 rounded-2xl bg-white border border-[#E6DDD0] flex items-stretch gap-3 transition-all ${
                      soldOut
                        ? 'opacity-70 cursor-not-allowed bg-[#F8F4EE]'
                        : 'hover:border-[#B45309]/60 hover:shadow-sm active:scale-[0.995] cursor-pointer'
                    }`}
                  >
                    <MenuVisual
                      name={item.name}
                      image={item.image}
                      svgType={item.svgType}
                      isSoldOut={soldOut}
                      className="w-[104px] h-[86px] rounded-xl shrink-0"
                    />

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <p className="text-[11px] text-[#6E5648] truncate">
                          {item.category} · {item.prepMinutes} mnt
                        </p>
                        <h3 className="mt-0.5 text-sm font-bold text-[#2C1E16] leading-snug line-clamp-2">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#5C473B] leading-relaxed line-clamp-2">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-sm font-bold tabular-nums ${
                            soldOut
                              ? 'text-[#8C7465] line-through'
                              : 'text-[#2C1E16]'
                          }`}
                        >
                          {formatRupiah(item.price)}
                        </span>

                        {soldOut ? (
                          <span className="text-[11px] font-semibold text-[#991B1B]">
                            Stok Habis
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF7F2] border border-[#E6DDD0] group-hover:bg-[#B45309] group-hover:text-white group-hover:border-[#B45309] text-xs font-semibold text-[#2C1E16] transition-colors whitespace-nowrap shrink-0">
                            <Plus className="w-3.5 h-3.5" />
                            <span>Tambah</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </main>

        {/* Floating Bottom Cart Bar */}
        {totalCartItems > 0 && (
          <div className="sticky bottom-3 z-30 px-4 pb-2 pointer-events-none">
            <button
              type="button"
              onClick={() => setIsCheckoutOpen(true)}
              className="pointer-events-auto w-full min-h-[52px] px-4 py-3 rounded-2xl bg-[#2C1E16] hover:bg-[#3B291F] active:scale-[0.99] text-[#FAF7F2] shadow-lg shadow-[#2C1E16]/25 flex items-center justify-between gap-3 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-[#B45309] text-white flex items-center justify-center shrink-0">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <div className="text-left min-w-0">
                  <p className="text-xs font-bold leading-tight truncate">
                    {totalCartItems} Item di Keranjang
                  </p>
                  <p className="text-[11px] text-[#E6DDD0]/80 leading-tight truncate">
                    Ketuk untuk checkout
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <span className="font-mono text-sm font-bold text-[#FCD34D] tabular-nums">
                  {formatRupiah(totalCartAmount)}
                </span>
                <ChevronRight className="w-4 h-4 text-[#FCD34D]" />
              </div>
            </button>
          </div>
        )}
      </div>

      <ItemDetailModal
        item={activeItem}
        onClose={() => setActiveItem(null)}
        onAddToCart={onAddToCart}
      />

      <CheckoutDrawer
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        tableCode={tableCode}
        tableZone={tableZone}
        cart={cart}
        upsellItems={upsellItems}
        onUpdateQuantity={onUpdateCartQty}
        onQuickAddUpsell={onQuickAddUpsell}
        onSubmitOrder={handleSubmitOrderRequest}
      />

      <QrisPaymentModal
        isOpen={isQrisOpen}
        amount={totalCartAmount}
        tableCode={tableCode}
        onConfirmPaid={handleConfirmQrisPaid}
        onCancel={() => setIsQrisOpen(false)}
      />

      <OrderReceiptModal
        order={activeReceiptOrder}
        onClose={() => setReceiptOrderId(null)}
      />
    </div>
  );
};

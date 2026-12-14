import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Minus,
  Plus,
  QrCode,
  Store,
  Trash2,
  Sparkles,
} from 'lucide-react';
import { CartItem, MenuItem, PaymentMethod } from '../types/resto';
import { formatRupiah } from '../data/menuData';
import { MenuVisual } from './MenuVisual';

interface CheckoutDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  tableCode: string;
  tableZone: string;
  cart: CartItem[];
  upsellItems: MenuItem[];
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onQuickAddUpsell: (item: MenuItem) => void;
  onSubmitOrder: (paymentMethod: PaymentMethod) => void;
}

export const CheckoutDrawer: React.FC<CheckoutDrawerProps> = ({
  isOpen,
  onClose,
  tableCode,
  tableZone,
  cart,
  upsellItems,
  onUpdateQuantity,
  onQuickAddUpsell,
  onSubmitOrder,
}) => {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('qris');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalAmount = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const handleUpsellClick = (item: MenuItem) => {
    onQuickAddUpsell(item);
    setRecentlyAddedId(item.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === item.id ? null : prev));
    }, 1200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#2C1E16]/55 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-[412px] h-[92vh] sm:h-[85vh] bg-[#FAF7F2] text-[#2C1E16] rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3.5 bg-white border-b border-[#E6DDD0] flex items-center justify-between gap-2 shrink-0">
          <button
            type="button"
            onClick={onClose}
            aria-label="Kembali ke menu"
            className="w-11 h-11 -ml-2 rounded-xl flex items-center justify-center text-[#2C1E16] hover:bg-[#FAF7F2] cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="flex-1 min-w-0">
            <h2
              id="checkout-drawer-title"
              className="text-base font-bold text-[#2C1E16] truncate"
            >
              Ringkasan Pesanan
            </h2>
            <p className="text-xs text-[#6E5648] truncate">
              Meja {tableCode} · {tableZone}
            </p>
          </div>

          <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-lg bg-[#F3EDE4] text-[#2C1E16] whitespace-nowrap shrink-0 tabular-nums">
            {totalItems} item
          </span>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-5">
          {cart.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <p className="text-sm font-medium text-[#5C473B]">
                Keranjang Anda masih kosong.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] px-5 py-2 rounded-xl bg-[#2C1E16] text-white text-sm font-semibold cursor-pointer"
              >
                Pilih Menu Sekarang
              </button>
            </div>
          ) : (
            <>
              <section className="space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6E5648]">
                  Daftar Pesanan
                </h3>
                <div className="bg-white rounded-2xl border border-[#E6DDD0] divide-y divide-[#F3EDE4]">
                  {cart.map((item) => {
                    const variantEntries = Object.entries(item.selectedVariants);
                    return (
                      <div key={item.cartKey} className="p-3.5 flex gap-3">
                        <MenuVisual
                          name={item.name}
                          image={item.image}
                          svgType={item.svgType}
                          className="w-16 h-16 rounded-xl shrink-0"
                        />

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="text-sm font-semibold text-[#2C1E16] leading-snug">
                              {item.name}
                            </h4>
                          </div>

                          {variantEntries.length > 0 && (
                            <p className="mt-0.5 text-xs text-[#6E5648]">
                              {variantEntries
                                .map(([key, val]) => `${key}: ${val}`)
                                .join(' · ')}
                            </p>
                          )}

                          {item.note && (
                            <p className="mt-1 text-xs text-[#92400E] bg-[#FEF3C7]/60 border border-[#FDE68A] rounded-md px-2 py-1">
                              Catatan: {item.note}
                            </p>
                          )}

                          <div className="mt-2.5 flex items-center justify-between gap-2">
                            <span className="font-mono text-sm font-bold text-[#2C1E16] tabular-nums">
                              {formatRupiah(item.price * item.quantity)}
                            </span>

                            <div className="inline-flex items-center rounded-lg border border-[#E6DDD0] bg-[#FAF7F2]">
                              <button
                                type="button"
                                aria-label={`Kurangi ${item.name}`}
                                onClick={() => onUpdateQuantity(item.cartKey, -1)}
                                className="w-9 h-9 flex items-center justify-center text-[#2C1E16] hover:text-[#B45309] cursor-pointer"
                              >
                                {item.quantity === 1 ? (
                                  <Trash2 className="w-3.5 h-3.5 text-[#DC2626]" />
                                ) : (
                                  <Minus className="w-3.5 h-3.5" />
                                )}
                              </button>
                              <span className="w-7 text-center font-mono text-xs font-bold tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                aria-label={`Tambah ${item.name}`}
                                onClick={() => onUpdateQuantity(item.cartKey, 1)}
                                className="w-9 h-9 flex items-center justify-center text-[#2C1E16] hover:text-[#B45309] cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              <section className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#B45309] inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Tambahan Favorit (Upsell)</span>
                  </h3>
                  <span className="text-[11px] text-[#6E5648]">
                    Tambah 1 klik
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  {upsellItems.map((upsell) => {
                    const isJustAdded = recentlyAddedId === upsell.id;
                    return (
                      <div
                        key={upsell.id}
                        className="p-2.5 rounded-2xl bg-white border border-[#E6DDD0] flex items-center gap-3"
                      >
                        <MenuVisual
                          name={upsell.name}
                          image={upsell.image}
                          svgType={upsell.svgType}
                          className="w-14 h-14 rounded-xl shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-semibold text-[#2C1E16] leading-snug truncate">
                            {upsell.name}
                          </h4>
                          <p className="mt-0.5 font-mono text-xs font-bold text-[#B45309] tabular-nums">
                            {formatRupiah(upsell.price)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleUpsellClick(upsell)}
                          className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1 cursor-pointer ${
                            isJustAdded
                              ? 'bg-[#15803D] text-white'
                              : 'bg-[#FAF7F2] text-[#2C1E16] border border-[#D8CBB8] hover:border-[#B45309] hover:text-[#B45309]'
                          }`}
                        >
                          {isJustAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Ditambah</span>
                            </>
                          ) : (
                            <span>+ Tambah</span>
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>

              <section className="space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#6E5648]">
                  Metode Pembayaran
                </h3>
                <div className="grid grid-cols-1 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('qris')}
                    className={`p-3.5 rounded-2xl border text-left transition-colors flex items-start gap-3 cursor-pointer ${
                      paymentMethod === 'qris'
                        ? 'bg-white border-[#B45309] ring-1 ring-[#B45309]'
                        : 'bg-white border-[#E6DDD0] hover:border-[#C4B29D]'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        paymentMethod === 'qris'
                          ? 'bg-[#B45309] text-white'
                          : 'bg-[#F3EDE4] text-[#2C1E16]'
                      }`}
                    >
                      <QrCode className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#2C1E16]">
                          QRIS Instan (Simulasi)
                        </span>
                        <span
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            paymentMethod === 'qris'
                              ? 'border-[#B45309]'
                              : 'border-[#C4B29D]'
                          }`}
                        >
                          {paymentMethod === 'qris' && (
                            <span className="w-2 h-2 rounded-full bg-[#B45309]" />
                          )}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#6E5648]">
                        Scan QRIS dari semua e-wallet & m-banking, otomatis lunas.
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('kasir')}
                    className={`p-3.5 rounded-2xl border text-left transition-colors flex items-start gap-3 cursor-pointer ${
                      paymentMethod === 'kasir'
                        ? 'bg-white border-[#B45309] ring-1 ring-[#B45309]'
                        : 'bg-white border-[#E6DDD0] hover:border-[#C4B29D]'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        paymentMethod === 'kasir'
                          ? 'bg-[#B45309] text-white'
                          : 'bg-[#F3EDE4] text-[#2C1E16]'
                      }`}
                    >
                      <Store className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#2C1E16]">
                          Bayar di Kasir
                        </span>
                        <span
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            paymentMethod === 'kasir'
                              ? 'border-[#B45309]'
                              : 'border-[#C4B29D]'
                          }`}
                        >
                          {paymentMethod === 'kasir' && (
                            <span className="w-2 h-2 rounded-full bg-[#B45309]" />
                          )}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#6E5648]">
                        Pesanan langsung diproses dapur, bayar tunai atau kartu di kasir.
                      </p>
                    </div>
                  </button>
                </div>
              </section>

              <section className="p-3.5 rounded-2xl bg-[#F3EDE4] border border-[#E6DDD0] space-y-1.5">
                <div className="flex items-center justify-between text-xs text-[#5C473B]">
                  <span>Subtotal ({totalItems} item)</span>
                  <span className="font-mono font-medium tabular-nums">
                    {formatRupiah(totalAmount)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-[#5C473B]">
                  <span>Pajak & Layanan</span>
                  <span className="font-medium text-[#15803D]">
                    Sudah termasuk (Nett)
                  </span>
                </div>
                <div className="pt-2 border-t border-[#DFD3C2] flex items-center justify-between">
                  <span className="text-sm font-bold text-[#2C1E16]">
                    Total Bayar
                  </span>
                  <span className="font-mono text-base font-bold text-[#2C1E16] tabular-nums">
                    {formatRupiah(totalAmount)}
                  </span>
                </div>
              </section>
            </>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-4 bg-white border-t border-[#E6DDD0] shrink-0">
            <button
              type="button"
              onClick={() => onSubmitOrder(paymentMethod)}
              className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#B45309] hover:bg-[#92400E] active:scale-[0.99] text-white text-sm font-semibold transition-all flex items-center justify-between cursor-pointer"
            >
              <span>Kirim Pesanan</span>
              <span className="font-mono font-bold tabular-nums">
                {formatRupiah(totalAmount)}
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

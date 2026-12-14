import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChefHat,
  Clock,
  MapPin,
  PlusCircle,
  QrCode,
  RotateCcw,
  Store,
  UtensilsCrossed,
} from 'lucide-react';
import { Order, OrderStatus } from '../types/resto';
import { formatRupiah } from '../data/menuData';

interface KitchenCashierViewProps {
  orders: Order[];
  onAdvanceStatus: (orderId: string, nextStatus: OrderStatus) => void;
  onTogglePaid: (orderId: string) => void;
  onSeedSampleOrder: () => void;
  onClearOrders: () => void;
  onSwitchToGuest: () => void;
}

type StatusFilter = 'Semua' | OrderStatus;

export const KitchenCashierView: React.FC<KitchenCashierViewProps> = ({
  orders,
  onAdvanceStatus,
  onTogglePaid,
  onSeedSampleOrder,
  onClearOrders,
  onSwitchToGuest,
}) => {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('Semua');

  const stats = useMemo(() => {
    const processing = orders.filter((o) => o.status === 'Diproses').length;
    const ready = orders.filter((o) => o.status === 'Siap Antar').length;
    const done = orders.filter((o) => o.status === 'Selesai').length;
    const revenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
    return { processing, ready, done, revenue };
  }, [orders]);

  const filteredOrders = useMemo(() => {
    if (statusFilter === 'Semua') return orders;
    return orders.filter((o) => o.status === statusFilter);
  }, [orders, statusFilter]);

  const formatTime = (iso: string) => {
    try {
      return new Date(iso).toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return '--:--';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 sm:py-6 space-y-5">
      {/* Operational Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#2C1E16] tracking-tight">
            Layar Kasir &amp; Dapur — SELMA Banjar
          </h1>
          <p className="text-xs sm:text-sm text-[#6E5648]">
            Pesanan dari QR meja masuk otomatis secara real-time tanpa perlu muat ulang.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onSeedSampleOrder}
            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white border border-[#D8CBB8] hover:border-[#B45309] text-xs font-semibold text-[#2C1E16] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <PlusCircle className="w-4 h-4 text-[#B45309]" />
            <span>Simulasi Order Masuk</span>
          </button>

          {orders.length > 0 && (
            <button
              type="button"
              onClick={onClearOrders}
              className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white border border-[#E6DDD0] hover:border-[#DC2626] hover:text-[#DC2626] text-xs font-semibold text-[#6E5648] inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Antrean</span>
            </button>
          )}
        </div>
      </div>

      {/* Summary KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-4 rounded-2xl bg-white border border-[#E6DDD0]">
          <p className="text-xs text-[#6E5648]">Sedang Diproses</p>
          <p className="mt-1 font-mono text-2xl font-bold text-[#B45309] tabular-nums">
            {stats.processing}
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-white border border-[#E6DDD0]">
          <p className="text-xs text-[#6E5648]">Siap Antar</p>
          <p className="mt-1 font-mono text-2xl font-bold text-[#15803D] tabular-nums">
            {stats.ready}
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-white border border-[#E6DDD0]">
          <p className="text-xs text-[#6E5648]">Selesai Disajikan</p>
          <p className="mt-1 font-mono text-2xl font-bold text-[#2C1E16] tabular-nums">
            {stats.done}
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-white border border-[#E6DDD0]">
          <p className="text-xs text-[#6E5648]">Total Transaksi Demo</p>
          <p className="mt-1 font-mono text-xl sm:text-2xl font-bold text-[#2C1E16] tabular-nums truncate">
            {formatRupiah(stats.revenue)}
          </p>
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {(['Semua', 'Diproses', 'Siap Antar', 'Selesai'] as StatusFilter[]).map(
          (tab) => {
            const isActive = statusFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`min-h-[40px] px-4 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#2C1E16] text-white'
                    : 'bg-white text-[#5C473B] border border-[#E6DDD0] hover:border-[#2C1E16]'
                }`}
              >
                {tab}
              </button>
            );
          }
        )}
      </div>

      {/* Orders Grid */}
      {filteredOrders.length === 0 ? (
        <div className="p-10 rounded-3xl bg-white border border-[#E6DDD0] text-center max-w-lg mx-auto space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#F3EDE4] text-[#B45309] flex items-center justify-center mx-auto">
            <UtensilsCrossed className="w-6 h-6" />
          </div>
          <h2 className="text-base font-bold text-[#2C1E16]">
            {orders.length === 0
              ? 'Belum Ada Pesanan Masuk'
              : `Tidak ada pesanan berstatus "${statusFilter}"`}
          </h2>
          <p className="text-xs sm:text-sm text-[#6E5648]">
            Kirim pesanan dari Tampilan Tamu atau klik tombol simulasi untuk melihat alur kerja dapur &amp; kasir.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={onSwitchToGuest}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#B45309] hover:bg-[#92400E] text-white text-xs font-semibold cursor-pointer"
            >
              Pesan dari Tampilan Tamu
            </button>
            <button
              type="button"
              onClick={onSeedSampleOrder}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#FAF7F2] border border-[#D8CBB8] text-xs font-semibold text-[#2C1E16] cursor-pointer"
            >
              Muat Contoh Pesanan
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 items-start">
          {filteredOrders.map((order) => {
            const isProcessing = order.status === 'Diproses';
            const isReady = order.status === 'Siap Antar';

            return (
              <article
                key={order.id}
                className="bg-white rounded-2xl border border-[#E6DDD0] overflow-hidden flex flex-col shadow-xs"
              >
                {/* Ticket Header */}
                <div className="p-4 bg-[#FAF7F2] border-b border-[#E6DDD0] space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-base font-bold text-[#2C1E16] tabular-nums">
                        {order.queueNumber}
                      </span>
                      <span className="text-xs text-[#6E5648] inline-flex items-center gap-1 font-mono tabular-nums">
                        <Clock className="w-3.5 h-3.5" />
                        {formatTime(order.createdAt)}
                      </span>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap ${
                        isProcessing
                          ? 'bg-amber-100 text-[#92400E]'
                          : isReady
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-stone-200 text-stone-700'
                      }`}
                    >
                      <ChefHat className="w-3.5 h-3.5" />
                      <span>{order.status}</span>
                    </span>
                  </div>

                  {/* Table Zone Badge & Payment Method */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#2C1E16] text-[#FAF7F2] text-xs font-semibold">
                      <MapPin className="w-3.5 h-3.5 text-[#F59E0B]" />
                      <span>
                        {order.tableCode} · {order.tableZone}
                      </span>
                    </span>

                    <button
                      type="button"
                      onClick={() => onTogglePaid(order.id)}
                      title="Klik untuk ubah status pembayaran"
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                        order.isPaid
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                          : 'bg-amber-50 border-amber-200 text-[#92400E] hover:bg-amber-100'
                      }`}
                    >
                      {order.paymentMethod === 'qris' ? (
                        <QrCode className="w-3.5 h-3.5" />
                      ) : (
                        <Store className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {order.paymentMethod === 'qris' ? 'QRIS' : 'Kasir'} ·{' '}
                        {order.isPaid ? 'Lunas' : 'Belum Bayar'}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Order Items & Customer Notes */}
                <div className="p-4 space-y-3 flex-1">
                  {order.items.map((item) => {
                    const variants = Object.entries(item.selectedVariants);
                    return (
                      <div
                        key={item.cartKey}
                        className="pb-2.5 border-b border-[#F3EDE4] last:border-b-0 last:pb-0"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-semibold text-[#2C1E16]">
                            <span className="font-mono font-bold text-[#B45309] mr-1.5 tabular-nums">
                              {item.quantity}×
                            </span>
                            {item.name}
                          </p>
                          <span className="font-mono text-xs text-[#6E5648] whitespace-nowrap tabular-nums">
                            {formatRupiah(item.price * item.quantity)}
                          </span>
                        </div>

                        {variants.length > 0 && (
                          <p className="mt-0.5 text-xs text-[#6E5648] pl-6">
                            {variants.map(([k, v]) => `${k}: ${v}`).join(' · ')}
                          </p>
                        )}

                        {item.note && (
                          <div className="mt-1.5 ml-6 px-2.5 py-1.5 rounded-lg bg-[#FEF3C7]/65 border border-[#FDE68A] text-xs text-[#78350F]">
                            <span className="font-semibold">Catatan:</span>{' '}
                            {item.note}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Footer & Status Transition Action */}
                <div className="p-4 pt-3 border-t border-[#E6DDD0] bg-[#FAF7F2]/60 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#6E5648] font-medium">Total Nett</span>
                    <span className="font-mono font-bold text-[#2C1E16] tabular-nums">
                      {formatRupiah(order.totalAmount)}
                    </span>
                  </div>

                  {isProcessing && (
                    <button
                      type="button"
                      onClick={() => onAdvanceStatus(order.id, 'Siap Antar')}
                      className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#B45309] hover:bg-[#92400E] text-white text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Tandai Siap Antar</span>
                    </button>
                  )}

                  {isReady && (
                    <button
                      type="button"
                      onClick={() => onAdvanceStatus(order.id, 'Selesai')}
                      className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Selesaikan Pesanan</span>
                    </button>
                  )}

                  {order.status === 'Selesai' && (
                    <div className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-[#F3EDE4] text-[#5C473B] text-xs font-medium text-center flex items-center justify-center">
                      Pesanan telah diantar ke meja
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};

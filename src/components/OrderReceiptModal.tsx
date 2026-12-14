import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Copy,
  MessageCircle,
  ChefHat,
  X,
} from 'lucide-react';
import { Order } from '../types/resto';
import { formatRupiah } from '../data/menuData';

interface OrderReceiptModalProps {
  order: Order | null;
  onClose: () => void;
}

export const OrderReceiptModal: React.FC<OrderReceiptModalProps> = ({
  order,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  if (!order) return null;

  const summaryLines = [
    `*STRUK PESANAN — SELMA RESTO & CAFE (KOTA BANJAR)*`,
    `Antrean: ${order.queueNumber}`,
    `Meja: ${order.tableCode} (${order.tableZone})`,
    `Status Dapur: ${order.status}`,
    `Pembayaran: ${
      order.paymentMethod === 'qris'
        ? 'QRIS Instan (Lunas)'
        : 'Bayar di Kasir'
    }`,
    `---`,
    ...order.items.map((item) => {
      const variants = Object.values(item.selectedVariants).join(', ');
      const variantText = variants ? ` (${variants})` : '';
      const noteText = item.note ? ` [Catatan: ${item.note}]` : '';
      return `${item.quantity}x ${item.name}${variantText}${noteText} — ${formatRupiah(
        item.price * item.quantity
      )}`;
    }),
    `---`,
    `*Total Nett: ${formatRupiah(order.totalAmount)}*`,
    `Estimasi saji: ±${order.estimatedMinutes} menit`,
  ].join('\n');

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(summaryLines)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryLines);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#2C1E16]/60 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="receipt-modal-title"
    >
      <div className="w-full sm:max-w-[412px] max-h-[92vh] bg-[#FAF7F2] text-[#2C1E16] rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        <div className="p-5 bg-[#2C1E16] text-[#FAF7F2] relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup struk"
            className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-[#F59E0B] text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            <span>Pesanan Diterima Dapur</span>
          </div>

          <h2 id="receipt-modal-title" className="mt-1 text-lg font-bold">
            SELMA Resto &amp; Cafe
          </h2>
          <p className="text-xs text-[#E6DDD0]/80">Kota Banjar · Struk Digital</p>

          <div className="mt-4 p-3.5 rounded-2xl bg-[#433025] flex items-center justify-between gap-3">
            <div>
              <span className="text-[11px] text-[#E6DDD0]/80 block">
                Nomor Antrean
              </span>
              <span className="font-mono text-2xl font-bold text-white tracking-tight tabular-nums">
                {order.queueNumber}
              </span>
            </div>
            <div className="text-right">
              <span className="text-[11px] text-[#E6DDD0]/80 block">
                Estimasi Waktu
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-sm font-semibold text-[#FCD34D] tabular-nums">
                <Clock className="w-3.5 h-3.5" />
                ±{order.estimatedMinutes} menit
              </span>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          <div className="p-3.5 rounded-2xl bg-white border border-[#E6DDD0] flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs text-[#6E5648]">Lokasi Meja</p>
              <p className="text-sm font-bold text-[#2C1E16] truncate">
                {order.tableCode} · {order.tableZone}
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-xs text-[#6E5648]">Status Dapur</p>
              <span
                className={`inline-flex items-center gap-1 mt-0.5 px-2.5 py-0.5 rounded-md text-xs font-semibold ${
                  order.status === 'Siap Antar'
                    ? 'bg-emerald-100 text-emerald-800'
                    : order.status === 'Selesai'
                    ? 'bg-stone-200 text-stone-700'
                    : 'bg-amber-100 text-[#92400E]'
                }`}
              >
                <ChefHat className="w-3.5 h-3.5" />
                <span>{order.status}</span>
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-[#E6DDD0] space-y-3">
            <div className="flex items-center justify-between text-xs text-[#6E5648] pb-2 border-b border-[#F3EDE4]">
              <span>Rincian Menu</span>
              <span>
                {order.paymentMethod === 'qris'
                  ? 'QRIS · Lunas'
                  : 'Bayar di Kasir'}
              </span>
            </div>

            <div className="space-y-2.5">
              {order.items.map((item) => {
                const variantText = Object.values(item.selectedVariants).join(
                  ', '
                );
                return (
                  <div
                    key={item.cartKey}
                    className="flex items-start justify-between gap-3 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-[#2C1E16]">
                        <span className="font-mono font-bold text-[#B45309] mr-1.5">
                          {item.quantity}×
                        </span>
                        {item.name}
                      </p>
                      {variantText && (
                        <p className="text-xs text-[#6E5648]">{variantText}</p>
                      )}
                      {item.note && (
                        <p className="text-xs text-[#92400E] italic">
                          “{item.note}”
                        </p>
                      )}
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#2C1E16] whitespace-nowrap shrink-0 tabular-nums pt-0.5">
                      {formatRupiah(item.price * item.quantity)}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-dashed border-[#D8CBB8] flex items-center justify-between">
              <span className="text-sm font-bold text-[#2C1E16]">
                Total Nett
              </span>
              <span className="font-mono text-base font-bold text-[#2C1E16] tabular-nums">
                {formatRupiah(order.totalAmount)}
              </span>
            </div>
          </div>
        </div>

        <div className="p-4 bg-white border-t border-[#E6DDD0] space-y-2 shrink-0">
          <div className="flex items-center gap-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Kirim Salinan ke WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              aria-label="Salin ringkasan struk"
              className="min-h-[44px] px-3 py-2.5 rounded-xl border border-[#E6DDD0] bg-[#FAF7F2] hover:bg-[#F3EDE4] text-xs font-semibold text-[#2C1E16] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Copy className="w-4 h-4" />
              <span>{copied ? 'Tersalin' : 'Salin'}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#2C1E16] hover:bg-[#433025] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Pesan Menu Lainnya
          </button>
        </div>
      </div>
    </div>
  );
};

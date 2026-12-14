import React from 'react';
import { CheckCircle2, ShieldCheck, X } from 'lucide-react';
import { formatRupiah } from '../data/menuData';

interface QrisPaymentModalProps {
  isOpen: boolean;
  amount: number;
  tableCode: string;
  onConfirmPaid: () => void;
  onCancel: () => void;
}

export const QrisPaymentModal: React.FC<QrisPaymentModalProps> = ({
  isOpen,
  amount,
  tableCode,
  onConfirmPaid,
  onCancel,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#2C1E16]/65 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qris-modal-title"
    >
      <div className="w-full max-w-[380px] bg-white text-[#2C1E16] rounded-3xl shadow-2xl border border-[#E6DDD0] overflow-hidden">
        <div className="px-5 py-4 bg-[#2C1E16] text-[#FAF7F2] flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-[#F59E0B] font-semibold">
              QRIS Instan · Simulasi
            </p>
            <h2 id="qris-modal-title" className="text-base font-bold">
              SELMA Resto &amp; Cafe Banjar
            </h2>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Tutup popup QRIS"
            className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 flex flex-col items-center text-center space-y-4">
          <div className="w-full py-2.5 px-3 rounded-xl bg-[#FAF7F2] border border-[#E6DDD0] flex items-center justify-between text-xs">
            <span className="text-[#6E5648]">Meja {tableCode}</span>
            <span className="font-mono text-base font-bold text-[#2C1E16] tabular-nums">
              {formatRupiah(amount)}
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-white border-2 border-[#2C1E16] shadow-sm">
            <svg
              viewBox="0 0 180 180"
              className="w-44 h-44"
              role="img"
              aria-label="Kode QRIS Pembayaran Simulasi"
            >
              <rect width="180" height="180" fill="#FFFFFF" />
              {/* Corner finder patterns */}
              <rect x="10" y="10" width="42" height="42" fill="#2C1E16" />
              <rect x="16" y="16" width="30" height="30" fill="#FFFFFF" />
              <rect x="22" y="22" width="18" height="18" fill="#2C1E16" />

              <rect x="128" y="10" width="42" height="42" fill="#2C1E16" />
              <rect x="134" y="16" width="30" height="30" fill="#FFFFFF" />
              <rect x="140" y="22" width="18" height="18" fill="#2C1E16" />

              <rect x="10" y="128" width="42" height="42" fill="#2C1E16" />
              <rect x="16" y="134" width="30" height="30" fill="#FFFFFF" />
              <rect x="22" y="140" width="18" height="18" fill="#2C1E16" />

              {/* QR Matrix blocks */}
              <rect x="64" y="12" width="10" height="10" fill="#2C1E16" />
              <rect x="84" y="12" width="10" height="10" fill="#2C1E16" />
              <rect x="104" y="12" width="10" height="10" fill="#2C1E16" />
              <rect x="64" y="32" width="20" height="10" fill="#2C1E16" />
              <rect x="94" y="32" width="20" height="10" fill="#2C1E16" />

              <rect x="12" y="64" width="10" height="20" fill="#2C1E16" />
              <rect x="32" y="74" width="10" height="10" fill="#2C1E16" />
              <rect x="54" y="64" width="18" height="10" fill="#2C1E16" />
              <rect x="84" y="64" width="14" height="14" fill="#B45309" />
              <rect x="108" y="64" width="10" height="20" fill="#2C1E16" />
              <rect x="128" y="64" width="20" height="10" fill="#2C1E16" />
              <rect x="158" y="64" width="12" height="20" fill="#2C1E16" />

              <rect x="12" y="94" width="20" height="10" fill="#2C1E16" />
              <rect x="42" y="94" width="10" height="20" fill="#2C1E16" />
              <rect x="64" y="88" width="12" height="12" fill="#2C1E16" />
              <rect x="84" y="88" width="14" height="14" fill="#2C1E16" />
              <rect x="108" y="94" width="20" height="10" fill="#2C1E16" />
              <rect x="138" y="88" width="10" height="20" fill="#2C1E16" />
              <rect x="158" y="94" width="12" height="10" fill="#2C1E16" />

              <rect x="64" y="114" width="20" height="10" fill="#2C1E16" />
              <rect x="94" y="114" width="10" height="20" fill="#2C1E16" />
              <rect x="114" y="114" width="20" height="10" fill="#2C1E16" />
              <rect x="148" y="114" width="22" height="10" fill="#2C1E16" />

              <rect x="64" y="138" width="12" height="12" fill="#2C1E16" />
              <rect x="84" y="148" width="20" height="10" fill="#2C1E16" />
              <rect x="114" y="136" width="16" height="16" fill="#2C1E16" />
              <rect x="140" y="138" width="10" height="20" fill="#2C1E16" />
              <rect x="158" y="148" width="12" height="22" fill="#2C1E16" />
              <rect x="64" y="160" width="20" height="10" fill="#2C1E16" />
              <rect x="104" y="160" width="26" height="10" fill="#2C1E16" />
            </svg>
          </div>

          <p className="text-xs text-[#6E5648] inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#15803D]" />
            <span>Mendukung GoPay, OVO, DANA, ShopeePay &amp; BCA/BRI/Mandiri</span>
          </p>

          <div className="w-full space-y-2 pt-1">
            <button
              type="button"
              onClick={onConfirmPaid}
              className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#B45309] hover:bg-[#92400E] text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Simulasi Pembayaran Berhasil</span>
            </button>

            <button
              type="button"
              onClick={onCancel}
              className="w-full min-h-[44px] px-4 py-2 rounded-xl text-xs font-medium text-[#6E5648] hover:bg-[#FAF7F2] transition-colors cursor-pointer"
            >
              Ubah Metode Pembayaran
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

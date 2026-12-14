import React, { useEffect, useState } from 'react';
import { Minus, Plus, X, Clock } from 'lucide-react';
import { MenuItem } from '../types/resto';
import { formatRupiah } from '../data/menuData';
import { MenuVisual } from './MenuVisual';

interface ItemDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (
    item: MenuItem,
    selectedVariants: Record<string, string>,
    note: string,
    quantity: number
  ) => void;
}

export const ItemDetailModal: React.FC<ItemDetailModalProps> = ({
  item,
  onClose,
  onAddToCart,
}) => {
  const [selectedVariants, setSelectedVariants] = useState<
    Record<string, string>
  >({});
  const [note, setNote] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (item) {
      const defaults: Record<string, string> = {};
      item.variants.forEach((group) => {
        if (group.options.length > 0) {
          defaults[group.name] = group.options[0];
        }
      });
      setSelectedVariants(defaults);
      setNote('');
      setQuantity(1);
    }
  }, [item]);

  if (!item) return null;

  const subtotal = item.price * quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddToCart(item, selectedVariants, note.trim(), quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#2C1E16]/55 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="item-detail-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-[412px] bg-[#FAF7F2] text-[#2C1E16] rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sm:hidden pt-3 pb-1 flex justify-center bg-[#FAF7F2]">
          <span className="w-10 h-1.5 rounded-full bg-[#D8CBB8]" />
        </div>

        <div className="relative h-48 sm:h-52 w-full shrink-0">
          <MenuVisual
            name={item.name}
            image={item.image}
            svgType={item.svgType}
            className="w-full h-full"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail menu"
            className="absolute top-3 right-3 w-11 h-11 rounded-full bg-[#FAF7F2]/90 text-[#2C1E16] hover:bg-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
          <div className="p-4 sm:p-5 overflow-y-auto space-y-4">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#6E5648]">
                <span className="font-medium text-[#B45309]">{item.category}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  ±{item.prepMinutes} menit
                </span>
              </div>

              <div className="mt-1 flex items-start justify-between gap-3">
                <h2
                  id="item-detail-title"
                  className="text-lg font-bold leading-snug text-[#2C1E16]"
                >
                  {item.name}
                </h2>
                <span className="font-mono text-base font-bold text-[#2C1E16] tabular-nums whitespace-nowrap shrink-0">
                  {formatRupiah(item.price)}
                </span>
              </div>

              <p className="mt-1.5 text-sm leading-relaxed text-[#5C473B]">
                {item.description}
              </p>
            </div>

            {item.variants.map((group) => (
              <div key={group.name} className="pt-2 border-t border-[#E6DDD0]">
                <label className="block text-xs font-semibold text-[#2C1E16] mb-2">
                  {group.name}
                </label>
                <div className="flex flex-wrap gap-2">
                  {group.options.map((option) => {
                    const isSelected = selectedVariants[group.name] === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() =>
                          setSelectedVariants((prev) => ({
                            ...prev,
                            [group.name]: option,
                          }))
                        }
                        className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? 'bg-[#2C1E16] text-[#FAF7F2] border-[#2C1E16]'
                            : 'bg-white text-[#2C1E16] border-[#E6DDD0] hover:border-[#B45309]'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="pt-2 border-t border-[#E6DDD0]">
              <label
                htmlFor="item-special-note"
                className="block text-xs font-semibold text-[#2C1E16] mb-1.5"
              >
                Catatan Khusus <span className="font-normal text-[#6E5648]">(opsional)</span>
              </label>
              <textarea
                id="item-special-note"
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Contoh: Tanpa daun bawang, saus dipisah, sedikit es..."
                className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#E6DDD0] text-sm text-[#2C1E16] placeholder:text-[#9A8577] focus:outline-none focus:border-[#B45309] resize-none"
              />
            </div>
          </div>

          <div className="p-4 border-t border-[#E6DDD0] bg-white flex items-center gap-3 shrink-0">
            <div className="inline-flex items-center rounded-xl border border-[#E6DDD0] bg-[#FAF7F2]">
              <button
                type="button"
                aria-label="Kurangi jumlah"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-11 h-11 flex items-center justify-center text-[#2C1E16] hover:text-[#B45309] cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-mono text-sm font-bold tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Tambah jumlah"
                onClick={() => setQuantity((q) => q + 1)}
                className="w-11 h-11 flex items-center justify-center text-[#2C1E16] hover:text-[#B45309] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="submit"
              className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#B45309] hover:bg-[#92400E] active:scale-[0.99] text-white text-sm font-semibold transition-all flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <span>Tambah</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {formatRupiah(subtotal)}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

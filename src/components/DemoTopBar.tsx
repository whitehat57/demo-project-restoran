import React from 'react';
import { MonitorCheck, Smartphone, MapPin } from 'lucide-react';
import { DemoViewMode } from '../types/resto';
import { TABLE_PRESETS } from '../data/menuData';

interface DemoTopBarProps {
  viewMode: DemoViewMode;
  onChangeViewMode: (mode: DemoViewMode) => void;
  activeTable: string;
  onChangeTable: (tableCode: string) => void;
  activeOrderCount: number;
}

export const DemoTopBar: React.FC<DemoTopBarProps> = ({
  viewMode,
  onChangeViewMode,
  activeTable,
  onChangeTable,
  activeOrderCount,
}) => {
  const hasPreset = TABLE_PRESETS.some(
    (t) => t.code.toLowerCase() === activeTable.toLowerCase()
  );

  return (
    <div className="w-full bg-[#2C1E16] text-[#FAF7F2] border-b border-[#433025] px-3 py-2 sm:px-6">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div
          className="inline-flex items-center p-1 rounded-xl bg-[#1D130E] border border-[#433025]"
          role="tablist"
          aria-label="Mode Tampilan Demo"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'guest'}
            onClick={() => onChangeViewMode('guest')}
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 min-h-[36px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'guest'
                ? 'bg-[#B45309] text-white shadow-sm'
                : 'text-[#E6DDD0]/80 hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5 shrink-0" />
            <span>Tampilan Tamu</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'kitchen'}
            onClick={() => onChangeViewMode('kitchen')}
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 min-h-[36px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'kitchen'
                ? 'bg-[#B45309] text-white shadow-sm'
                : 'text-[#E6DDD0]/80 hover:text-white'
            }`}
          >
            <MonitorCheck className="w-3.5 h-3.5 shrink-0" />
            <span>Simulasi Layar Kasir/Dapur</span>
            {activeOrderCount > 0 && (
              <span
                className={`ml-0.5 px-1.5 py-0.5 rounded-md font-mono text-[11px] leading-none tabular-nums ${
                  viewMode === 'kitchen'
                    ? 'bg-[#2C1E16] text-[#FAF7F2]'
                    : 'bg-[#B45309] text-white'
                }`}
              >
                {activeOrderCount}
              </span>
            )}
          </button>
        </div>

        <div className="flex items-center gap-2 ml-auto sm:ml-0">
          <label
            htmlFor="demo-table-select"
            className="inline-flex items-center gap-1 text-[11px] text-[#E6DDD0]/80 whitespace-nowrap shrink-0"
          >
            <MapPin className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
            <span className="hidden xs:inline sm:inline">Simulasi Meja:</span>
          </label>
          <select
            id="demo-table-select"
            value={activeTable}
            onChange={(e) => onChangeTable(e.target.value)}
            className="min-h-[36px] px-2.5 py-1 rounded-lg bg-[#433025] border border-[#5B4234] text-xs font-medium text-[#FAF7F2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] cursor-pointer"
          >
            {!hasPreset && (
              <option value={activeTable}>{activeTable} (Dari URL)</option>
            )}
            {TABLE_PRESETS.map((preset) => (
              <option key={preset.code} value={preset.code}>
                {preset.code} · {preset.zone}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

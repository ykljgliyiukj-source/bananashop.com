"use client";

import React from 'react';
import Icon from '@/components/ui/AppIcon';
import type { MapOption } from './OrderPageClient';

const QUICK_AMOUNTS = [1, 5, 10, 50, 100];

interface Props {
  map: MapOption;
  quantity: number;
  setQuantity: (q: number) => void;
  onConfirm: () => void;
  onBack: () => void;
}

export default function QuantitySelector({ map, quantity, setQuantity, onConfirm, onBack }: Props) {
  const total = map.pricePerM * quantity;

  const handleInput = (val: string) => {
    const n = parseInt(val, 10);
    if (!isNaN(n) && n >= 1 && n <= 10000) setQuantity(n);
    else if (val === '') setQuantity(1);
  };

  return (
    <div className="glass-card rounded-2xl p-6 animate-slide-up">
      {/* Map reminder */}
      <div className="flex items-center gap-3 mb-6 p-3 rounded-xl bg-primary/5 border border-primary/20">
        <Icon name="MapIcon" size={18} className="text-primary shrink-0" />
        <div>
          <p className="text-sm font-bold text-foreground">{map.nameTh}</p>
          <p className="text-xs text-muted-foreground">{map.name} · ฿{map.pricePerM}/M</p>
        </div>
      </div>

      <h2 className="text-lg font-bold text-foreground mb-5 flex items-center gap-2">
        <Icon name="BoltIcon" size={20} className="text-primary" />
        เลือกจำนวน M ที่ต้องการ
      </h2>

      {/* Quick select */}
      <div className="mb-5">
        <p className="text-xs text-muted-foreground mb-3 uppercase tracking-widest font-semibold">เลือกด่วน</p>
        <div className="flex flex-wrap gap-2">
          {QUICK_AMOUNTS.map(amt => (
            <button
              key={amt}
              onClick={() => setQuantity(amt)}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200 ${
                quantity === amt
                  ? 'bg-primary text-primary-foreground shadow-neon'
                  : 'glass border border-white/10 text-muted-foreground hover:border-primary/40 hover:text-foreground'
              }`}
            >
              {amt}M
            </button>
          ))}
        </div>
      </div>

      {/* Manual input with stepper */}
      <div className="mb-6">
        <p className="text-xs text-muted-foreground mb-3 uppercase tracking-widest font-semibold">กรอกจำนวนเอง</p>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-11 h-11 rounded-xl glass border border-white/10 flex items-center justify-center text-foreground hover:border-primary/40 hover:text-primary transition-all font-bold text-lg"
          >
            −
          </button>
          <div className="flex-1 relative">
            <input
              type="number"
              min={1}
              max={10000}
              value={quantity}
              onChange={e => handleInput(e.target.value)}
              className="input-glass text-center text-xl font-bold"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground font-bold">M</span>
          </div>
          <button
            onClick={() => setQuantity(Math.min(10000, quantity + 1))}
            className="w-11 h-11 rounded-xl glass border border-white/10 flex items-center justify-center text-foreground hover:border-primary/40 hover:text-primary transition-all font-bold text-lg"
          >
            +
          </button>
        </div>
      </div>

      {/* Price display */}
      <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">{quantity}M × ฿{map.pricePerM}</span>
          <span className="text-2xl font-bold text-neon">฿{total.toLocaleString()}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 py-3 rounded-xl glass border border-white/10 text-sm font-semibold text-muted-foreground hover:text-foreground hover:border-white/20 transition-all flex items-center justify-center gap-2"
        >
          <Icon name="ArrowLeftIcon" size={16} />
          ย้อนกลับ
        </button>
        <button
          onClick={onConfirm}
          className="flex-2 btn-neon px-8 py-3 text-sm font-bold flex items-center justify-center gap-2"
        >
          ถัดไป
          <Icon name="ArrowRightIcon" size={16} />
        </button>
      </div>
    </div>
  );
}
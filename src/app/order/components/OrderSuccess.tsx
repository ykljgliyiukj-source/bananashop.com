"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import type { MapOption } from './OrderPageClient';

interface Props {
  orderId: string;
  map: MapOption | null;
  quantity: number;
  totalPrice: number;
}

export default function OrderSuccess({ orderId, map, quantity, totalPrice }: Props) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const target = totalPrice;
    const duration = 1200;
    const steps = 40;
    const stepVal = target / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += stepVal;
      if (current >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(interval);
  }, [totalPrice]);

  return (
    <div className="max-w-md mx-auto px-4 py-16 text-center animate-fade-in">
      <div className="glass-strong rounded-3xl p-8 shadow-glass">
        {/* Success icon */}
        <div className="w-20 h-20 rounded-full bg-primary/15 border-2 border-primary mx-auto mb-6 flex items-center justify-center animate-pulse-neon">
          <Icon name="CheckCircleIcon" size={40} className="text-primary" />
        </div>

        <h2 className="text-2xl font-bold text-foreground mb-2">ออเดอร์สำเร็จ!</h2>
        <p className="text-muted-foreground text-sm mb-6">
          คำสั่งซื้อของคุณได้รับการยืนยันแล้ว
        </p>

        {/* Order details */}
        <div className="space-y-3 mb-6 text-left">
          <div className="flex justify-between p-3 rounded-xl bg-primary/5 border border-primary/20">
            <span className="text-xs text-muted-foreground">Order ID</span>
            <span className="text-xs font-bold text-primary font-mono">{orderId}</span>
          </div>
          {map && (
            <div className="flex justify-between p-3 rounded-xl glass border border-white/5">
              <span className="text-xs text-muted-foreground">แมพ</span>
              <span className="text-xs font-semibold text-foreground">{map.nameTh}</span>
            </div>
          )}
          <div className="flex justify-between p-3 rounded-xl glass border border-white/5">
            <span className="text-xs text-muted-foreground">จำนวน</span>
            <span className="text-xs font-semibold text-foreground">{quantity}M</span>
          </div>
          <div className="flex justify-between p-3 rounded-xl bg-primary/5 border border-primary/20">
            <span className="text-sm font-bold text-foreground">ยอดชำระ</span>
            <span className="text-xl font-bold text-neon">฿{count.toLocaleString()}</span>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 mb-6">
          <div className="flex items-center gap-2 justify-center">
            <Icon name="ClockIcon" size={15} className="text-blue-400" />
            <p className="text-xs text-blue-300 font-medium">
              คาดว่าจะได้รับ Farm ID ภายใน <strong>5-15 นาที</strong>
            </p>
          </div>
        </div>

        <Link
          href="/order"
          className="btn-neon w-full py-3 text-sm font-bold flex items-center justify-center gap-2 rounded-xl"
        >
          <Icon name="PlusCircleIcon" size={18} />
          สั่งซื้อเพิ่มเติม
        </Link>
      </div>
    </div>
  );
}
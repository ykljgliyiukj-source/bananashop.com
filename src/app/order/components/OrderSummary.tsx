"use client";

import React from 'react';
import Icon from '@/components/ui/AppIcon';
import type { MapOption, OrderStep } from './OrderPageClient';

interface Props {
  selectedMap: MapOption | null;
  quantity: number;
  totalPrice: number;
  step: OrderStep;
}

export default function OrderSummary({ selectedMap, quantity, totalPrice, step }: Props) {
  return (
    <div className="glass-strong rounded-2xl p-5 sticky top-24">
      <h3 className="text-sm font-bold text-foreground mb-4 flex items-center gap-2">
        <Icon name="ShoppingCartIcon" size={16} className="text-primary" />
        สรุปรายการ
      </h3>

      {!selectedMap ? (
        <div className="text-center py-8">
          <div className="w-12 h-12 rounded-full bg-muted mx-auto mb-3 flex items-center justify-center">
            <Icon name="MapIcon" size={20} className="text-muted-foreground" />
          </div>
          <p className="text-xs text-muted-foreground">เลือกแมพก่อนเพื่อดูสรุปรายการ</p>
        </div>
      ) : (
        <div className="space-y-3">
          {/* Map info */}
          <div className="p-3 rounded-xl bg-primary/5 border border-primary/20">
            <div className="flex items-center gap-2 mb-1">
              <Icon name="MapIcon" size={14} className="text-primary" />
              <span className="text-xs font-bold text-foreground">{selectedMap.nameTh}</span>
            </div>
            <p className="text-xs text-muted-foreground pl-5">{selectedMap.name}</p>
          </div>

          {/* Rows */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">ความยาก</span>
              <span className={`font-semibold ${selectedMap.difficultyColor}`}>{selectedMap.difficulty}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">ราคา/M</span>
              <span className="text-foreground font-medium">฿{selectedMap.pricePerM}</span>
            </div>
            {step !== 'map' && (
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">จำนวน</span>
                <span className="text-foreground font-medium">{quantity}M</span>
              </div>
            )}
          </div>

          {step !== 'map' && (
            <>
              <div className="border-t border-white/10 pt-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-foreground">รวมทั้งหมด</span>
                  <span className="text-xl font-bold text-neon">฿{totalPrice.toLocaleString()}</span>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* Trust badges */}
      <div className="mt-5 pt-4 border-t border-white/5 space-y-2">
        {[
          { icon: 'ShieldCheckIcon', text: 'ปลอดภัย 100%' },
          { icon: 'BoltIcon', text: 'รับ ID ภายใน 15 นาที' },
          { icon: 'ChatBubbleLeftRightIcon', text: 'ซัพพอร์ต 24/7' },
        ].map(item => (
          <div key={item.text} className="flex items-center gap-2">
            <Icon name={item.icon as never} size={13} className="text-primary shrink-0" />
            <span className="text-xs text-muted-foreground">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
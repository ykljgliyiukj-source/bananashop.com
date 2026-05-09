"use client";

import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface Stats {
  total: number;
  pending: number;
  processing: number;
  completed: number;
  revenue: number;
}

export default function AdminStatsRow({ stats }: { stats: Stats }) {
  const cards = [
    {
      label: 'ออเดอร์วันนี้',
      value: stats.total.toString(),
      icon: 'ShoppingBagIcon',
      color: 'text-primary',
      bg: 'bg-primary/10 border-primary/20',
      glow: 'shadow-neon',
    },
    {
      label: 'รอดำเนินการ',
      value: stats.pending.toString(),
      icon: 'ClockIcon',
      color: 'text-yellow-400',
      bg: 'bg-yellow-500/10 border-yellow-500/20',
      glow: '',
    },
    {
      label: 'กำลังดำเนินการ',
      value: stats.processing.toString(),
      icon: 'ArrowPathIcon',
      color: 'text-blue-400',
      bg: 'bg-blue-500/10 border-blue-500/20',
      glow: '',
    },
    {
      label: 'รายได้วันนี้',
      value: `฿${stats.revenue.toLocaleString()}`,
      icon: 'CurrencyDollarIcon',
      color: 'text-primary',
      bg: 'bg-primary/10 border-primary/20',
      glow: 'shadow-neon',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, i) => (
        <div
          key={card.label}
          className={`glass-card rounded-2xl p-4 border ${card.bg} animate-slide-up`}
          style={{ animationDelay: `${i * 60}ms` }}
        >
          <div className="flex items-start justify-between mb-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${card.bg} border ${card.glow}`}>
              <Icon name={card.icon as never} size={18} className={card.color} />
            </div>
            <span className="w-1.5 h-1.5 rounded-full bg-primary/40 animate-pulse mt-1" />
          </div>
          <p className={`text-2xl font-bold ${card.color} mb-0.5`}>{card.value}</p>
          <p className="text-xs text-muted-foreground">{card.label}</p>
        </div>
      ))}
    </div>
  );
}
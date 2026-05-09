"use client";

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import type { Order, OrderStatus } from './AdminDashboardClient';

interface Props {
  orders: Order[];
  onUpdateStatus: (id: string, status: OrderStatus) => void;
}

const STATUS_CONFIG: Record<OrderStatus, { label: string; badge: string; next: OrderStatus; nextLabel: string }> = {
  pending: {
    label: 'รอดำเนินการ',
    badge: 'badge-pending',
    next: 'processing',
    nextLabel: 'เริ่มดำเนินการ',
  },
  processing: {
    label: 'กำลังดำเนินการ',
    badge: 'badge-processing',
    next: 'completed',
    nextLabel: 'ทำเครื่องหมายว่าเสร็จ',
  },
  completed: {
    label: 'เสร็จสิ้น',
    badge: 'badge-completed',
    next: 'completed',
    nextLabel: '',
  },
};

export default function AdminOrdersTable({ orders, onUpdateStatus }: Props) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (orders.length === 0) {
    return (
      <div className="glass-card rounded-2xl p-12 text-center border border-white/5">
        <Icon name="InboxIcon" size={40} className="text-muted-foreground mx-auto mb-4" />
        <p className="text-muted-foreground text-sm">ไม่มีออเดอร์ในหมวดนี้</p>
      </div>
    );
  }

  return (
    <>
      {/* Desktop table */}
      <div className="hidden md:block glass-strong rounded-2xl overflow-hidden border border-white/5">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/5">
              {['Order ID', 'ผู้ใช้', 'แมพ', 'จำนวน', 'ราคา', 'สถานะ', 'เวลา', 'จัดการ'].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-bold text-muted-foreground uppercase tracking-widest">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => {
              const cfg = STATUS_CONFIG[order.status];
              return (
                <tr
                  key={order.id}
                  className={`border-b border-white/5 transition-all duration-300 hover:bg-white/[0.02] ${order.isNew ? 'row-flash' : ''}`}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {order.isNew && (
                        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse shrink-0" />
                      )}
                      <span className="text-xs font-mono font-bold text-primary">{order.id}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center text-[10px] font-bold text-primary shrink-0">
                        {order.username.charAt(0)}
                      </div>
                      <span className="text-sm text-foreground font-medium">{order.username}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm text-foreground">{order.mapTh}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm font-bold text-foreground">{order.quantity}M</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm font-bold text-neon-subtle">฿{order.price.toLocaleString()}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-1 rounded-full font-semibold ${cfg.badge}`}>
                      {cfg.label}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs text-muted-foreground font-mono">{order.time}</span>
                  </td>
                  <td className="px-4 py-3">
                    {order.status !== 'completed' && (
                      <button
                        onClick={() => onUpdateStatus(order.id, cfg.next)}
                        className="text-xs px-3 py-1.5 rounded-lg glass border border-white/10 text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all font-medium"
                      >
                        {cfg.nextLabel}
                      </button>
                    )}
                    {order.status === 'completed' && (
                      <span className="text-xs text-primary flex items-center gap-1">
                        <Icon name="CheckCircleIcon" size={13} />
                        เสร็จแล้ว
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden space-y-3">
        {orders.map(order => {
          const cfg = STATUS_CONFIG[order.status];
          const isExpanded = expandedId === order.id;
          return (
            <div
              key={order.id}
              className={`glass-card rounded-2xl border border-white/5 overflow-hidden transition-all ${order.isNew ? 'row-flash' : ''}`}
            >
              <button
                onClick={() => setExpandedId(isExpanded ? null : order.id)}
                className="w-full p-4 text-left"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {order.isNew && <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />}
                    <span className="text-xs font-mono font-bold text-primary">{order.id}</span>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${cfg.badge}`}>
                    {cfg.label}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-foreground">{order.username}</p>
                    <p className="text-xs text-muted-foreground">{order.mapTh} · {order.quantity}M</p>
                  </div>
                  <div className="text-right">
                    <p className="text-base font-bold text-neon-subtle">฿{order.price.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground font-mono">{order.time}</p>
                  </div>
                </div>
              </button>

              {isExpanded && order.status !== 'completed' && (
                <div className="px-4 pb-4 border-t border-white/5 pt-3">
                  <button
                    onClick={() => { onUpdateStatus(order.id, cfg.next); setExpandedId(null); }}
                    className="w-full py-2.5 rounded-xl text-sm font-semibold glass border border-primary/30 text-primary hover:bg-primary/10 transition-all"
                  >
                    {cfg.nextLabel}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Count */}
      <p className="text-xs text-muted-foreground text-right mt-3">
        แสดง {orders.length} ออเดอร์
      </p>
    </>
  );
}
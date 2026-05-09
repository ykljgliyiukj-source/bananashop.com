"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';
import AdminStatsRow from './AdminStatsRow';
import AdminOrdersTable from './AdminOrdersTable';
import AdminSettingsPanel from './AdminSettingsPanel';
import AdminMapsPanel from './AdminMapsPanel';
import {
  isAdminLoggedIn,
  adminLogout,
  getOrders,
  updateOrderStatus,
  Order,
  OrderStatus,
} from '@/lib/store';

type AdminTab = 'orders' | 'settings' | 'maps';

export default function AdminDashboardClient() {
  const router = useRouter();
  const [authed, setAuthed] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<'all' | OrderStatus>('all');
  const [activeTab, setActiveTab] = useState<AdminTab>('orders');

  // Check auth on mount
  useEffect(() => {
    if (!isAdminLoggedIn()) {
      router.replace('/admin-login');
      return;
    }
    setAuthed(true);
    setOrders(getOrders());
  }, [router]);

  // Poll for new orders every 5 seconds
  const refreshOrders = useCallback(() => {
    setOrders(getOrders());
  }, []);

  useEffect(() => {
    if (!authed) return;
    const interval = setInterval(refreshOrders, 5000);
    return () => clearInterval(interval);
  }, [authed, refreshOrders]);

  const handleUpdateStatus = (id: string, status: OrderStatus) => {
    updateOrderStatus(id, status);
    setOrders(getOrders());
  };

  const handleLogout = () => {
    adminLogout();
    router.push('/admin-login');
  };

  if (!authed) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter);

  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    processing: orders.filter(o => o.status === 'processing').length,
    completed: orders.filter(o => o.status === 'completed').length,
    revenue: orders.filter(o => o.status === 'completed').reduce((s, o) => s + o.price, 0),
  };

  return (
    <div className="max-w-7xl mx-auto px-4 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between py-8 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Admin Panel</span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-neon" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            แดชบอร์ด<span className="text-gradient-green">หลังบ้าน</span>
          </h1>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold glass border border-white/10 text-muted-foreground hover:text-red-400 hover:border-red-400/30 transition-all"
        >
          <Icon name="ArrowRightOnRectangleIcon" size={16} />
          ออกจากระบบ
        </button>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 mb-8 flex-wrap">
        {([
          { key: 'orders', label: 'คำสั่งซื้อ', icon: 'ClipboardDocumentListIcon' },
          { key: 'settings', label: 'ตั้งค่าเว็บไซต์', icon: 'Cog6ToothIcon' },
          { key: 'maps', label: 'จัดการแมพ', icon: 'MapIcon' },
        ] as { key: AdminTab; label: string; icon: string }[]).map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
              activeTab === tab.key
                ? 'bg-primary text-primary-foreground shadow-neon'
                : 'glass border border-white/10 text-muted-foreground hover:text-foreground hover:border-white/20'
            }`}
          >
            <Icon name={tab.icon} size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Orders Tab */}
      {activeTab === 'orders' && (
        <>
          <AdminStatsRow stats={stats} />

          <div className="flex gap-2 mt-8 mb-4 flex-wrap">
            {[
              { key: 'all', label: 'ทั้งหมด', count: orders.length },
              { key: 'pending', label: 'รอดำเนินการ', count: stats.pending },
              { key: 'processing', label: 'กำลังดำเนินการ', count: stats.processing },
              { key: 'completed', label: 'เสร็จสิ้น', count: stats.completed },
            ].map(f => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key as typeof filter)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
                  filter === f.key
                    ? 'bg-primary text-primary-foreground shadow-neon'
                    : 'glass border border-white/10 text-muted-foreground hover:text-foreground hover:border-white/20'
                }`}
              >
                {f.label}
                <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${
                  filter === f.key ? 'bg-primary-foreground/20 text-primary-foreground' : 'bg-white/10'
                }`}>
                  {f.count}
                </span>
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="glass rounded-2xl p-12 text-center text-muted-foreground">
              <Icon name="ClipboardDocumentListIcon" size={40} className="mx-auto mb-3 opacity-30" />
              <p className="text-sm">ยังไม่มีคำสั่งซื้อ</p>
            </div>
          ) : (
            <AdminOrdersTable orders={filtered} onUpdateStatus={handleUpdateStatus} />
          )}
        </>
      )}

      {/* Settings Tab */}
      {activeTab === 'settings' && <AdminSettingsPanel />}

      {/* Maps Tab */}
      {activeTab === 'maps' && <AdminMapsPanel />}
    </div>
  );
}
export { Order };
export { OrderStatus };
"use client";

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import type { MapOption } from './OrderPageClient';

interface Props {
  map: MapOption;
  quantity: number;
  totalPrice: number;
  onSuccess: () => void;
  onBack: () => void;
}

export default function PaymentForm({ map, quantity, totalPrice, onSuccess, onBack }: Props) {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [gameId, setGameId] = useState('');

  const handlePhone = (val: string) => {
    const cleaned = val.replace(/\D/g, '').slice(0, 10);
    setPhone(cleaned);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!gameId.trim()) {
      setError('กรุณากรอก Game ID ของคุณ');
      return;
    }
    if (phone.length !== 10 || !phone.startsWith('0')) {
      setError('กรุณากรอกเบอร์โทรศัพท์ TrueMoney ให้ถูกต้อง (10 หลัก เริ่มต้นด้วย 0)');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSuccess();
    }, 2000);
  };

  const formatPhone = (p: string) => {
    if (p.length <= 3) return p;
    if (p.length <= 6) return `${p.slice(0, 3)}-${p.slice(3)}`;
    return `${p.slice(0, 3)}-${p.slice(3, 6)}-${p.slice(6)}`;
  };

  return (
    <div className="glass-card rounded-2xl p-6 animate-slide-up">
      <h2 className="text-lg font-bold text-foreground mb-5 flex items-center gap-2">
        <Icon name="CreditCardIcon" size={20} className="text-primary" />
        ชำระเงินผ่าน TrueMoney Wallet
      </h2>

      {/* TrueMoney banner */}
      <div className="mb-5 p-4 rounded-xl bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center text-xl">
            💳
          </div>
          <div>
            <p className="text-sm font-bold text-orange-300">TrueMoney Wallet</p>
            <p className="text-xs text-muted-foreground">โอนเงินผ่านแอป TrueMoney</p>
          </div>
          <div className="ml-auto">
            <span className="text-xs px-2 py-1 rounded-full bg-orange-500/20 text-orange-300 font-semibold">
              แนะนำ
            </span>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Game ID */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
            Game ID ของคุณ
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              <Icon name="IdentificationIcon" size={16} />
            </span>
            <input
              type="text"
              className="input-glass pl-9"
              placeholder="กรอก Game ID ที่จะรับ Farm"
              value={gameId}
              onChange={e => setGameId(e.target.value)}
            />
          </div>
        </div>

        {/* Phone number */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
            เบอร์โทรศัพท์ TrueMoney
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              <Icon name="PhoneIcon" size={16} />
            </span>
            <input
              type="tel"
              className="input-glass pl-9 tracking-widest"
              placeholder="0XX-XXX-XXXX"
              value={formatPhone(phone)}
              onChange={e => handlePhone(e.target.value)}
              maxLength={12}
            />
          </div>
          <p className="text-xs text-muted-foreground">
            กรอกเบอร์ที่ผูกกับ TrueMoney Wallet ของคุณ
          </p>
        </div>

        {/* Amount to pay */}
        <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-muted-foreground">แมพ</span>
            <span className="text-sm text-foreground font-medium">{map.nameTh}</span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-muted-foreground">จำนวน</span>
            <span className="text-sm text-foreground font-medium">{quantity}M</span>
          </div>
          <div className="border-t border-white/10 pt-2 mt-2 flex justify-between items-center">
            <span className="text-sm font-bold text-foreground">ยอดชำระ</span>
            <span className="text-2xl font-bold text-neon">฿{totalPrice.toLocaleString()}</span>
          </div>
        </div>

        {/* Steps */}
        <div className="p-4 rounded-xl glass border border-white/5 space-y-3">
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">วิธีชำระเงิน</p>
          {[
            'เปิดแอป TrueMoney Wallet',
            `โอนเงิน ฿${totalPrice.toLocaleString()} ไปที่เบอร์ที่แจ้ง`,
            'กด "ยืนยันการชำระเงิน" ด้านล่าง',
            'รับ Farm ID ภายใน 5-15 นาที',
          ].map((step, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-[10px] font-bold text-primary shrink-0 mt-0.5">
                {i + 1}
              </div>
              <span className="text-xs text-muted-foreground">{step}</span>
            </div>
          ))}
        </div>

        {/* Error */}
        {error && (
          <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm flex items-center gap-2">
            <Icon name="ExclamationCircleIcon" size={16} className="shrink-0" />
            {error}
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onBack}
            className="flex-1 py-3 rounded-xl glass border border-white/10 text-sm font-semibold text-muted-foreground hover:text-foreground hover:border-white/20 transition-all flex items-center justify-center gap-2"
          >
            <Icon name="ArrowLeftIcon" size={16} />
            ย้อนกลับ
          </button>
          <button
            type="submit"
            disabled={loading}
            className="flex-2 btn-neon px-8 py-3 text-sm font-bold flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                กำลังดำเนินการ...
              </>
            ) : (
              <>
                <Icon name="CheckCircleIcon" size={18} />
                ยืนยันการชำระเงิน
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
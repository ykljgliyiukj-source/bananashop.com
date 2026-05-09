"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import MapSelectionGrid from './MapSelectionGrid';
import QuantitySelector from './QuantitySelector';
import PaymentForm from './PaymentForm';
import OrderSummary from './OrderSummary';
import OrderSuccess from './OrderSuccess';
import { getMapSettings, saveOrder, MapSetting } from '@/lib/store';

export type MapOption = MapSetting;
export type OrderStep = 'map' | 'quantity' | 'payment';

export default function OrderPageClient() {
  const router = useRouter();
  const [maps, setMaps] = useState<MapOption[]>([]);
  const [step, setStep] = useState<OrderStep>('map');
  const [selectedMap, setSelectedMap] = useState<MapOption | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [completed, setCompleted] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [username, setUsername] = useState('');

  useEffect(() => {
    setMaps(getMapSettings());
    // Get username from sessionStorage if set during login
    const u = sessionStorage.getItem('ginkluay_username') || 'ผู้ใช้';
    setUsername(u);
  }, []);

  const totalPrice = selectedMap ? selectedMap.pricePerM * quantity : 0;

  const handleMapSelect = (map: MapOption) => {
    if (!map.available) return;
    setSelectedMap(map);
    setStep('quantity');
  };

  const handleQuantityConfirm = () => {
    setStep('payment');
  };

  const handlePaymentSuccess = () => {
    const id = 'GK' + Date.now().toString().slice(-6);
    setOrderId(id);

    if (selectedMap) {
      const now = new Date();
      const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      saveOrder({
        id,
        username,
        map: selectedMap.id,
        mapTh: selectedMap.nameTh,
        quantity,
        price: totalPrice,
        status: 'pending',
        time: timeStr,
        createdAt: Date.now(),
        isNew: true,
      });
    }

    setCompleted(true);
  };

  if (completed) {
    return <OrderSuccess orderId={orderId} map={selectedMap} quantity={quantity} totalPrice={totalPrice} />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 pb-16">
      {/* Header */}
      <div className="text-center py-10">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-3">
          กินกล้วยช็อป · ระบบสั่งซื้อ
        </p>
        <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-3">
          สั่งซื้อ <span className="text-gradient-green">Farm ID</span>
        </h1>
        <p className="text-muted-foreground text-sm max-w-md mx-auto">
          เลือกแมพ → เลือกจำนวน M → ชำระเงิน → รับ ID ทันที
        </p>
      </div>

      {/* Step indicator */}
      <StepIndicator currentStep={step} />

      {/* Main layout */}
      <div className="mt-8 grid lg:grid-cols-3 gap-6">
        {/* Left: Steps */}
        <div className="lg:col-span-2">
          {step === 'map' && (
            <MapSelectionGrid
              maps={maps}
              selectedMap={selectedMap}
              onSelect={handleMapSelect}
            />
          )}
          {step === 'quantity' && selectedMap && (
            <QuantitySelector
              map={selectedMap}
              quantity={quantity}
              setQuantity={setQuantity}
              onConfirm={handleQuantityConfirm}
              onBack={() => setStep('map')}
            />
          )}
          {step === 'payment' && selectedMap && (
            <PaymentForm
              map={selectedMap}
              quantity={quantity}
              totalPrice={totalPrice}
              onSuccess={handlePaymentSuccess}
              onBack={() => setStep('quantity')}
            />
          )}
        </div>

        {/* Right: Summary */}
        <div className="lg:col-span-1">
          <OrderSummary
            selectedMap={selectedMap}
            quantity={quantity}
            totalPrice={totalPrice}
            step={step}
          />
        </div>
      </div>
    </div>
  );
}

function StepIndicator({ currentStep }: { currentStep: OrderStep }) {
  const steps: { key: OrderStep; label: string; icon: string }[] = [
    { key: 'map', label: 'เลือกแมพ', icon: '🗺️' },
    { key: 'quantity', label: 'จำนวน M', icon: '⚡' },
    { key: 'payment', label: 'ชำระเงิน', icon: '💳' },
  ];

  const idx = steps.findIndex(s => s.key === currentStep);

  return (
    <div className="flex items-center justify-center gap-0 max-w-sm mx-auto">
      {steps.map((s, i) => (
        <React.Fragment key={s.key}>
          <div className="flex flex-col items-center gap-1.5">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center text-base font-bold transition-all duration-300 ${
                i < idx
                  ? 'bg-primary text-primary-foreground shadow-neon'
                  : i === idx
                  ? 'bg-primary/20 border-2 border-primary text-primary animate-pulse-neon' :'bg-muted border border-white/10 text-muted-foreground'
              }`}
            >
              {i < idx ? '✓' : s.icon}
            </div>
            <span className={`text-xs font-medium ${i === idx ? 'text-primary' : 'text-muted-foreground'}`}>
              {s.label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div
              className={`flex-1 h-0.5 mx-2 mb-5 transition-all duration-500 ${
                i < idx ? 'bg-primary shadow-neon' : 'bg-white/10'
              }`}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
import React from 'react';
import AuthBackground from '../components/AuthBackground';
import OrderPageClient from './components/OrderPageClient';
import Header from '@/components/Header';

export default function OrderPage() {
  return (
    <main className="relative min-h-screen w-full bg-background overflow-x-hidden">
      <div className="noise-overlay" aria-hidden="true" />
      <AuthBackground />
      <Header />
      <div className="relative z-10 pt-20">
        <OrderPageClient />
      </div>
    </main>
  );
}
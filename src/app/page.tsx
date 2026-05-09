"use client";

import React, { useState } from 'react';
import AuthBackground from './components/AuthBackground';
import AuthCard from './components/AuthCard';

export default function SignUpLoginPage() {
  const [tab, setTab] = useState<'login' | 'register'>('login');

  return (
    <main className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-background">
      {/* Noise overlay */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Animated background */}
      <AuthBackground />

      {/* Auth card */}
      <div className="relative z-10 w-full max-w-md mx-auto px-4 py-8">
        <AuthCard tab={tab} setTab={setTab} />
      </div>
    </main>
  );
}
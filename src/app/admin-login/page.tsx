import React from 'react';
import AuthBackground from '../components/AuthBackground';
import AdminLoginClient from './AdminLoginClient';

export default function AdminLoginPage() {
  return (
    <main className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-background">
      <div className="noise-overlay" aria-hidden="true" />
      <AuthBackground />
      <div className="relative z-10 w-full max-w-sm mx-auto px-4 py-8">
        <AdminLoginClient />
      </div>
    </main>
  );
}

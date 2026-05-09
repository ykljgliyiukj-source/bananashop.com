import React from 'react';
import AuthBackground from '../components/AuthBackground';
import AdminDashboardClient from './components/AdminDashboardClient';

export default function AdminDashboardPage() {
  return (
    <main className="relative min-h-screen w-full bg-background overflow-x-hidden">
      <div className="noise-overlay" aria-hidden="true" />
      <AuthBackground />
      <div className="relative z-10 pt-8">
        <AdminDashboardClient />
      </div>
    </main>
  );
}
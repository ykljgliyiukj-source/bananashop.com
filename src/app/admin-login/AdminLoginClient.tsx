"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';
import { adminLogin } from '@/lib/store';

export default function AdminLoginClient() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!username || !password) {
      setError('กรุณากรอกข้อมูลให้ครบถ้วน');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const ok = adminLogin(username, password);
      setLoading(false);
      if (ok) {
        router.push('/admin-dashboard');
      } else {
        setError('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
      }
    }, 600);
  };

  return (
    <div className="glass-strong rounded-3xl p-8 shadow-glass animate-fade-in">
      <div className="flex flex-col items-center mb-8 gap-3">
        <div className="flex items-center gap-3">
          <AppLogo size={44} />
          <span className="text-2xl font-bold tracking-tight text-foreground">
            กินกล้วย<span className="text-neon-subtle">ช็อป</span>
          </span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
          <Icon name="ShieldCheckIcon" size={14} className="text-primary" />
          <span className="text-xs font-semibold text-primary">เข้าสู่ระบบแอดมิน</span>
        </div>
      </div>

      {error && (
        <div className="mb-4 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm flex items-center gap-2">
          <Icon name="ExclamationCircleIcon" size={16} className="shrink-0" />
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
            ชื่อผู้ใช้
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              <Icon name="UserIcon" size={16} />
            </span>
            <input
              type="text"
              className="input-glass pl-9"
              placeholder="ชื่อผู้ใช้แอดมิน"
              value={username}
              onChange={e => setUsername(e.target.value)}
              autoComplete="username"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
            รหัสผ่าน
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              <Icon name="LockClosedIcon" size={16} />
            </span>
            <input
              type={showPass ? 'text' : 'password'}
              className="input-glass pl-9 pr-10"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={() => setShowPass(v => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Icon name={showPass ? 'EyeSlashIcon' : 'EyeIcon'} size={16} />
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-neon w-full py-3 text-sm font-bold mt-2 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
              กำลังเข้าสู่ระบบ...
            </>
          ) : (
            <>
              <Icon name="ShieldCheckIcon" size={18} />
              เข้าสู่ระบบแอดมิน
            </>
          )}
        </button>
      </form>
    </div>
  );
}

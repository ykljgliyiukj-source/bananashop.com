"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';

interface AuthCardProps {
  tab: 'login' | 'register';
  setTab: (t: 'login' | 'register') => void;
}

export default function AuthCard({ tab, setTab }: AuthCardProps) {
  const router = useRouter();

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPass, setShowPass] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!loginForm.email || !loginForm.password) {
      setError('กรุณากรอกข้อมูลให้ครบถ้วน');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // Save username derived from email for order tracking
      const uname = loginForm.email.split('@')[0];
      sessionStorage.setItem('ginkluay_username', uname);
      router.push('/order');
    }, 1200);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!registerForm.username || !registerForm.email || !registerForm.password) {
      setError('กรุณากรอกข้อมูลให้ครบถ้วน');
      return;
    }
    if (registerForm.password !== registerForm.confirmPassword) {
      setError('รหัสผ่านไม่ตรงกัน');
      return;
    }
    if (registerForm.password.length < 6) {
      setError('รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      sessionStorage.setItem('ginkluay_username', registerForm.username);
      router.push('/order');
    }, 1400);
  };

  return (
    <div className="glass-strong rounded-3xl p-8 shadow-glass animate-fade-in">
      {/* Logo */}
      <div className="flex flex-col items-center mb-8 gap-3">
        <div className="flex items-center gap-3">
          <AppLogo size={44} />
          <span className="text-2xl font-bold tracking-tight text-foreground">
            กินกล้วย<span className="text-neon-subtle">ช็อป</span>
          </span>
        </div>
        <p className="text-muted-foreground text-sm text-center">
          ซื้อ Farm ID ในเกมได้ง่ายๆ รวดเร็ว ปลอดภัย
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/10 mb-6">
        <button
          onClick={() => { setTab('login'); setError(''); }}
          className={`flex-1 py-3 text-sm font-semibold tracking-wide transition-all ${tab === 'login' ? 'tab-active' : 'text-muted-foreground hover:text-foreground'}`}
        >
          เข้าสู่ระบบ
        </button>
        <button
          onClick={() => { setTab('register'); setError(''); }}
          className={`flex-1 py-3 text-sm font-semibold tracking-wide transition-all ${tab === 'register' ? 'tab-active' : 'text-muted-foreground hover:text-foreground'}`}
        >
          สมัครสมาชิก
        </button>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-4 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm flex items-center gap-2">
          <Icon name="ExclamationCircleIcon" size={16} className="shrink-0" />
          {error}
        </div>
      )}

      {/* Login Form */}
      {tab === 'login' && (
        <form onSubmit={handleLogin} className="space-y-4 animate-slide-up">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
              อีเมล
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                <Icon name="EnvelopeIcon" size={16} />
              </span>
              <input
                type="email"
                className="input-glass pl-9"
                placeholder="your@email.com"
                value={loginForm.email}
                onChange={e => setLoginForm(p => ({ ...p, email: e.target.value }))}
                autoComplete="email"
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
                value={loginForm.password}
                onChange={e => setLoginForm(p => ({ ...p, password: e.target.value }))}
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
                <Icon name="ArrowRightCircleIcon" size={18} />
                เข้าสู่ระบบ
              </>
            )}
          </button>

          <p className="text-center text-xs text-muted-foreground pt-2">
            ยังไม่มีบัญชี?{' '}
            <button
              type="button"
              onClick={() => setTab('register')}
              className="text-primary hover:text-accent transition-colors font-semibold"
            >
              สมัครสมาชิก
            </button>
          </p>
        </form>
      )}

      {/* Register Form */}
      {tab === 'register' && (
        <form onSubmit={handleRegister} className="space-y-4 animate-slide-up">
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
                placeholder="ชื่อผู้ใช้ในเกม"
                value={registerForm.username}
                onChange={e => setRegisterForm(p => ({ ...p, username: e.target.value }))}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
              อีเมล
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                <Icon name="EnvelopeIcon" size={16} />
              </span>
              <input
                type="email"
                className="input-glass pl-9"
                placeholder="your@email.com"
                value={registerForm.email}
                onChange={e => setRegisterForm(p => ({ ...p, email: e.target.value }))}
                autoComplete="email"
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
                placeholder="อย่างน้อย 6 ตัวอักษร"
                value={registerForm.password}
                onChange={e => setRegisterForm(p => ({ ...p, password: e.target.value }))}
                autoComplete="new-password"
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

          <div className="space-y-2">
            <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
              ยืนยันรหัสผ่าน
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                <Icon name="ShieldCheckIcon" size={16} />
              </span>
              <input
                type={showPass ? 'text' : 'password'}
                className="input-glass pl-9"
                placeholder="ยืนยันรหัสผ่าน"
                value={registerForm.confirmPassword}
                onChange={e => setRegisterForm(p => ({ ...p, confirmPassword: e.target.value }))}
                autoComplete="new-password"
              />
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
                กำลังสมัครสมาชิก...
              </>
            ) : (
              <>
                <Icon name="UserPlusIcon" size={18} />
                สมัครสมาชิก
              </>
            )}
          </button>

          <p className="text-center text-xs text-muted-foreground pt-2">
            มีบัญชีแล้ว?{' '}
            <button
              type="button"
              onClick={() => setTab('login')}
              className="text-primary hover:text-accent transition-colors font-semibold"
            >
              เข้าสู่ระบบ
            </button>
          </p>
        </form>
      )}

      {/* Footer note */}
      <div className="mt-6 pt-5 border-t border-white/5 flex items-center justify-center gap-2 text-xs text-muted-foreground">
        <Icon name="ShieldCheckIcon" size={13} className="text-primary" />
        ปลอดภัย · ชำระผ่าน TrueMoney Wallet
      </div>
    </div>
  );
}
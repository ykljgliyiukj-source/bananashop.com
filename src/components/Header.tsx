"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';
import { getSiteSettings } from '@/lib/store';

const NAV_LINKS = [
  { label: 'สั่งซื้อ', href: '/order' },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [siteName, setSiteName] = useState('กินกล้วยช็อป');
  const [logoUrl, setLogoUrl] = useState('');

  useEffect(() => {
    const s = getSiteSettings();
    setSiteName(s?.siteName);
    setLogoUrl(s?.logoUrl);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) setMobileOpen(false);
  }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  const nameParts = siteName?.length > 4
    ? [siteName?.slice(0, Math.ceil(siteName?.length / 2)), siteName?.slice(Math.ceil(siteName?.length / 2))]
    : [siteName, ''];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass-strong border-b border-white/5 py-3' : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            {logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              (<img src={logoUrl} alt="โลโก้" className="w-9 h-9 rounded-xl object-cover" onError={() => setLogoUrl('')} />)
            ) : (
              <AppLogo size={36} />
            )}
            <span className="text-lg font-bold tracking-tight text-foreground">
              {nameParts?.[0]}<span className="text-neon-subtle">{nameParts?.[1]}</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS?.map(link => {
              const isActive = pathname === link?.href;
              return (
                <Link
                  key={link?.href}
                  href={link?.href}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-primary/15 text-primary border border-primary/30' :'text-muted-foreground hover:text-foreground hover:bg-white/5'
                  }`}
                >
                  {link?.label}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA */}
          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              ออนไลน์
            </div>
            <Link
              href="/"
              className="btn-neon px-5 py-2 text-xs font-bold rounded-xl flex items-center gap-1.5"
            >
              <Icon name="ArrowRightOnRectangleIcon" size={14} />
              ออกจากระบบ
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(v => !v)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl glass border border-white/10 text-foreground"
            aria-label={mobileOpen ? 'ปิดเมนู' : 'เปิดเมนู'}
          >
            <Icon name={mobileOpen ? 'XMarkIcon' : 'Bars3Icon'} size={20} />
          </button>
        </div>
      </header>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
        </div>
      )}
      {/* Mobile menu */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-50 w-72 md:hidden glass-strong border-l border-white/5 flex flex-col transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-5 border-b border-white/5">
          <div className="flex items-center gap-2">
            {logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              (<img src={logoUrl} alt="โลโก้" className="w-8 h-8 rounded-lg object-cover" onError={() => setLogoUrl('')} />)
            ) : (
              <AppLogo size={32} />
            )}
            <span className="font-bold text-foreground">{siteName}</span>
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className="w-8 h-8 flex items-center justify-center rounded-lg glass border border-white/10 text-muted-foreground"
            aria-label="ปิดเมนู"
          >
            <Icon name="XMarkIcon" size={16} />
          </button>
        </div>

        <nav className="flex-1 p-5 space-y-2" aria-label="Mobile navigation">
          {NAV_LINKS?.map(link => {
            const isActive = pathname === link?.href;
            return (
              <Link
                key={link?.href}
                href={link?.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-primary/15 text-primary border border-primary/30' :'text-muted-foreground hover:text-foreground hover:bg-white/5'
                }`}
                onClick={() => setMobileOpen(false)}
              >
                {link?.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-5 border-t border-white/5">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="btn-neon w-full py-3 text-sm font-bold flex items-center justify-center gap-2 rounded-xl"
          >
            <Icon name="ArrowRightOnRectangleIcon" size={16} />
            ออกจากระบบ
          </Link>
        </div>
      </div>
    </>
  );
}
import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 py-6">
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">
          © 2026 FarmShop · ให้บริการ Farm ID ในเกม
        </p>
        <div className="flex items-center gap-5 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-foreground transition-colors font-medium">
            นโยบายความเป็นส่วนตัว
          </Link>
          <Link href="/" className="hover:text-foreground transition-colors font-medium">
            เงื่อนไขการใช้งาน
          </Link>
        </div>
      </div>
    </footer>
  );
}
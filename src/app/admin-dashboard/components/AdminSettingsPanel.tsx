"use client";

import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import { getSiteSettings, saveSiteSettings, SiteSettings } from '@/lib/store';

export default function AdminSettingsPanel() {
  const [settings, setSettings] = useState<SiteSettings>({
    siteName: 'กินกล้วยช็อป',
    logoUrl: '',
    backgroundType: 'default',
    backgroundValue: '',
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSettings(getSiteSettings());
  }, []);

  const handleSave = () => {
    saveSiteSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="glass rounded-2xl p-6 space-y-5">
        <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
          <Icon name="Cog6ToothIcon" size={20} className="text-primary" />
          ตั้งค่าเว็บไซต์
        </h2>

        {/* Site Name */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
            ชื่อเว็บไซต์
          </label>
          <input
            type="text"
            className="input-glass w-full"
            value={settings.siteName}
            onChange={e => setSettings(p => ({ ...p, siteName: e.target.value }))}
            placeholder="ชื่อเว็บไซต์"
          />
        </div>

        {/* Logo URL */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
            URL โลโก้ (ใส่ลิงก์รูปภาพ)
          </label>
          <input
            type="url"
            className="input-glass w-full"
            value={settings.logoUrl}
            onChange={e => setSettings(p => ({ ...p, logoUrl: e.target.value }))}
            placeholder="https://example.com/logo.png"
          />
          {settings.logoUrl && (
            <div className="mt-2 flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={settings.logoUrl}
                alt="ตัวอย่างโลโก้"
                className="w-12 h-12 rounded-xl object-cover border border-white/10"
                onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />
              <span className="text-xs text-muted-foreground">ตัวอย่างโลโก้</span>
            </div>
          )}
        </div>

        {/* Background Type */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
            พื้นหลังเว็บไซต์
          </label>
          <div className="flex gap-2 flex-wrap">
            {([
              { key: 'default', label: 'ค่าเริ่มต้น' },
              { key: 'image', label: 'รูปภาพ (URL)' },
              { key: 'color', label: 'สีพื้นหลัง' },
            ] as { key: SiteSettings['backgroundType']; label: string }[]).map(opt => (
              <button
                key={opt.key}
                onClick={() => setSettings(p => ({ ...p, backgroundType: opt.key }))}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  settings.backgroundType === opt.key
                    ? 'bg-primary text-primary-foreground shadow-neon'
                    : 'glass border border-white/10 text-muted-foreground hover:text-foreground'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {settings.backgroundType === 'image' && (
            <input
              type="url"
              className="input-glass w-full mt-2"
              value={settings.backgroundValue}
              onChange={e => setSettings(p => ({ ...p, backgroundValue: e.target.value }))}
              placeholder="https://example.com/background.jpg"
            />
          )}
          {settings.backgroundType === 'color' && (
            <div className="flex items-center gap-3 mt-2">
              <input
                type="color"
                className="w-12 h-10 rounded-lg border border-white/10 bg-transparent cursor-pointer"
                value={settings.backgroundValue || '#0a0a0a'}
                onChange={e => setSettings(p => ({ ...p, backgroundValue: e.target.value }))}
              />
              <input
                type="text"
                className="input-glass flex-1"
                value={settings.backgroundValue}
                onChange={e => setSettings(p => ({ ...p, backgroundValue: e.target.value }))}
                placeholder="#0a0a0a"
              />
            </div>
          )}
        </div>

        <button
          onClick={handleSave}
          className={`btn-neon px-6 py-2.5 text-sm font-bold flex items-center gap-2 rounded-xl transition-all ${
            saved ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400' : ''
          }`}
        >
          {saved ? (
            <>
              <Icon name="CheckCircleIcon" size={16} />
              บันทึกแล้ว!
            </>
          ) : (
            <>
              <Icon name="CloudArrowUpIcon" size={16} />
              บันทึกการตั้งค่า
            </>
          )}
        </button>
      </div>
    </div>
  );
}

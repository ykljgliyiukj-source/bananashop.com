"use client";

import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import { getMapSettings, saveMapSettings, MapSetting } from '@/lib/store';

const DIFFICULTY_OPTIONS: MapSetting['difficulty'][] = ['ง่าย', 'ปานกลาง', 'ยาก', 'ยากมาก'];
const DIFFICULTY_COLORS: Record<MapSetting['difficulty'], string> = {
  'ง่าย': 'text-emerald-400',
  'ปานกลาง': 'text-blue-400',
  'ยาก': 'text-orange-400',
  'ยากมาก': 'text-purple-400',
};

export default function AdminMapsPanel() {
  const [maps, setMaps] = useState<MapSetting[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setMaps(getMapSettings());
  }, []);

  const updateMap = (id: string, field: keyof MapSetting, value: string | number | boolean) => {
    setMaps(prev => prev.map(m => {
      if (m.id !== id) return m;
      if (field === 'difficulty') {
        const diff = value as MapSetting['difficulty'];
        return { ...m, difficulty: diff, difficultyColor: DIFFICULTY_COLORS[diff] };
      }
      return { ...m, [field]: value };
    }));
  };

  const handleSave = () => {
    saveMapSettings(maps);
    setSaved(true);
    setEditingId(null);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
          <Icon name="MapIcon" size={20} className="text-primary" />
          จัดการแมพฟาร์ม
        </h2>
        <button
          onClick={handleSave}
          className={`px-5 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all ${
            saved
              ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-400' :'btn-neon'
          }`}
        >
          {saved ? (
            <><Icon name="CheckCircleIcon" size={16} />บันทึกแล้ว!</>
          ) : (
            <><Icon name="CloudArrowUpIcon" size={16} />บันทึกทั้งหมด</>
          )}
        </button>
      </div>

      <div className="space-y-3">
        {maps.map(map => (
          <div key={map.id} className="glass rounded-2xl border border-white/5 overflow-hidden">
            {/* Map header row */}
            <div
              className="flex items-center justify-between p-4 cursor-pointer hover:bg-white/5 transition-colors"
              onClick={() => setEditingId(editingId === map.id ? null : map.id)}
            >
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={map.image}
                  alt={map.nameTh}
                  className="w-10 h-10 rounded-lg object-cover border border-white/10"
                  onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-foreground text-sm">{map.nameTh}</span>
                    {map.tag && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/20">
                        {map.tag}
                      </span>
                    )}
                    <span className={`text-xs font-medium ${map.difficultyColor}`}>{map.difficulty}</span>
                  </div>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span className="text-xs text-muted-foreground">{map.pricePerM} ฿/M</span>
                    <span className={`text-xs font-semibold ${map.available ? 'text-emerald-400' : 'text-red-400'}`}>
                      {map.available ? '● เปิดใช้งาน' : '● ปิดใช้งาน'}
                    </span>
                  </div>
                </div>
              </div>
              <Icon
                name={editingId === map.id ? 'ChevronUpIcon' : 'ChevronDownIcon'}
                size={18}
                className="text-muted-foreground"
              />
            </div>

            {/* Edit form */}
            {editingId === map.id && (
              <div className="border-t border-white/5 p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">ชื่อแมพ (ไทย)</label>
                  <input
                    type="text"
                    className="input-glass w-full"
                    value={map.nameTh}
                    onChange={e => updateMap(map.id, 'nameTh', e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">ชื่อแมพ (EN)</label>
                  <input
                    type="text"
                    className="input-glass w-full"
                    value={map.name}
                    onChange={e => updateMap(map.id, 'name', e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">ราคา (฿/M)</label>
                  <input
                    type="number"
                    className="input-glass w-full"
                    value={map.pricePerM}
                    min={1}
                    onChange={e => updateMap(map.id, 'pricePerM', Number(e.target.value))}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">ความยาก</label>
                  <select
                    className="input-glass w-full"
                    value={map.difficulty}
                    onChange={e => updateMap(map.id, 'difficulty', e.target.value as MapSetting['difficulty'])}
                  >
                    {DIFFICULTY_OPTIONS.map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">แท็ก (ไม่บังคับ)</label>
                  <input
                    type="text"
                    className="input-glass w-full"
                    value={map.tag || ''}
                    onChange={e => updateMap(map.id, 'tag', e.target.value)}
                    placeholder="เช่น ยอดนิยม, ใหม่, แนะนำ"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">URL รูปภาพ</label>
                  <input
                    type="url"
                    className="input-glass w-full"
                    value={map.image}
                    onChange={e => updateMap(map.id, 'image', e.target.value)}
                    placeholder="https://..."
                  />
                </div>
                <div className="sm:col-span-2 flex items-center gap-3">
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">สถานะ</label>
                  <button
                    onClick={() => updateMap(map.id, 'available', !map.available)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                      map.available
                        ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-400' :'bg-red-500/15 border border-red-500/30 text-red-400'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${map.available ? 'bg-emerald-400' : 'bg-red-400'}`} />
                    {map.available ? 'เปิดใช้งาน' : 'ปิดใช้งาน'}
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

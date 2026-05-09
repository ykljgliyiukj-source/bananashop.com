"use client";

import React from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import type { MapOption } from './OrderPageClient';

interface Props {
  maps: MapOption[];
  selectedMap: MapOption | null;
  onSelect: (map: MapOption) => void;
}

export default function MapSelectionGrid({ maps, selectedMap, onSelect }: Props) {
  return (
    <div>
      <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
        <Icon name="MapIcon" size={20} className="text-primary" />
        เลือกแมพที่จะฟาร์ม
      </h2>

      {/* Grid: 6 cards, 3 cols desktop, 2 cols mobile */}
      {/* Row 1: Maple Forest | Crystal Cave | Lava Rift */}
      {/* Row 2: Shadow Realm | Ocean Depths | Sky Islands */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {maps.map((map, index) => (
          /* card cs-1 rs-1 */
          <button
            key={map.id}
            onClick={() => onSelect(map)}
            disabled={!map.available}
            className={`relative rounded-2xl overflow-hidden text-left transition-all duration-300 group animate-slide-up ${
              !map.available ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
            } ${selectedMap?.id === map.id ? 'glass-card selected' : 'glass-card'}`}
            style={{ animationDelay: `${index * 60}ms` }}
          >
            {/* Image */}
            <div className="relative aspect-[4/3] overflow-hidden">
              <AppImage
                src={map.image}
                alt={`${map.nameTh} — game map screenshot, dark atmospheric fantasy landscape`}
                fill
                className={`object-cover map-card-img ${!map.available ? '' : 'group-hover:scale-105'}`}
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              {/* Dark scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Tag badge */}
              {map.tag && (
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary text-primary-foreground">
                  {map.tag}
                </div>
              )}

              {/* Unavailable overlay */}
              {!map.available && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/60">
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                    ปิดชั่วคราว
                  </span>
                </div>
              )}

              {/* Selected indicator */}
              {selectedMap?.id === map.id && (
                <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-primary flex items-center justify-center shadow-neon">
                  <Icon name="CheckIcon" size={14} className="text-primary-foreground" />
                </div>
              )}
            </div>

            {/* Info */}
            <div className="p-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-bold text-foreground leading-tight">{map.nameTh}</p>
                  <p className="text-[10px] text-muted-foreground">{map.name}</p>
                </div>
                <span className={`text-[10px] font-semibold shrink-0 ${map.difficultyColor}`}>
                  {map.difficulty}
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">ราคา/M</span>
                <span className="text-sm font-bold text-neon-subtle">฿{map.pricePerM}</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
"use client";

// ─── Types ───────────────────────────────────────────────────────────────────

export type OrderStatus = 'pending' | 'processing' | 'completed';

export interface Order {
  id: string;
  username: string;
  map: string;
  mapTh: string;
  quantity: number;
  price: number;
  status: OrderStatus;
  time: string;
  createdAt: number;
  isNew?: boolean;
}

export interface MapSetting {
  id: string;
  name: string;
  nameTh: string;
  difficulty: 'ง่าย' | 'ปานกลาง' | 'ยาก' | 'ยากมาก';
  difficultyColor: string;
  image: string;
  pricePerM: number;
  available: boolean;
  tag?: string;
}

export interface SiteSettings {
  siteName: string;
  logoUrl: string;
  backgroundType: 'default' | 'image' | 'color';
  backgroundValue: string;
}

// ─── Keys ────────────────────────────────────────────────────────────────────

const ORDERS_KEY = 'ginkluay_orders';
const SETTINGS_KEY = 'ginkluay_settings';
const MAPS_KEY = 'ginkluay_maps';
const ADMIN_SESSION_KEY = 'ginkluay_admin_session';

// ─── Admin Auth ───────────────────────────────────────────────────────────────

const ADMIN_USERNAME = 'ทีม';
const ADMIN_PASSWORD = 'ทีม';

export function adminLogin(username: string, password: string): boolean {
  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
    }
    return true;
  }
  return false;
}

export function adminLogout() {
  if (typeof window !== 'undefined') {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
  }
}

export function isAdminLoggedIn(): boolean {
  if (typeof window === 'undefined') return false;
  return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
}

// ─── Orders ──────────────────────────────────────────────────────────────────

export function getOrders(): Order[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveOrder(order: Order): void {
  if (typeof window === 'undefined') return;
  const orders = getOrders();
  orders.unshift(order);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders.slice(0, 200)));
}

export function updateOrderStatus(id: string, status: OrderStatus): void {
  if (typeof window === 'undefined') return;
  const orders = getOrders();
  const updated = orders.map(o => o.id === id ? { ...o, status } : o);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(updated));
}

// ─── Site Settings ────────────────────────────────────────────────────────────

const DEFAULT_SETTINGS: SiteSettings = {
  siteName: 'กินกล้วยช็อป',
  logoUrl: '',
  backgroundType: 'default',
  backgroundValue: '',
};

export function getSiteSettings(): SiteSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSiteSettings(settings: Partial<SiteSettings>): void {
  if (typeof window === 'undefined') return;
  const current = getSiteSettings();
  localStorage.setItem(SETTINGS_KEY, JSON.stringify({ ...current, ...settings }));
}

// ─── Map Settings ─────────────────────────────────────────────────────────────

const DEFAULT_MAPS: MapSetting[] = [
  {
    id: 'maple-forest',
    name: 'Maple Forest',
    nameTh: 'ป่าเมเปิล',
    difficulty: 'ง่าย',
    difficultyColor: 'text-emerald-400',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=80',
    pricePerM: 15,
    available: true,
    tag: 'ยอดนิยม',
  },
  {
    id: 'crystal-cave',
    name: 'Crystal Cave',
    nameTh: 'ถ้ำคริสตัล',
    difficulty: 'ปานกลาง',
    difficultyColor: 'text-blue-400',
    image: 'https://images.unsplash.com/photo-1527489377706-5bf97e608852?w=600&q=80',
    pricePerM: 25,
    available: true,
    tag: 'แนะนำ',
  },
  {
    id: 'lava-rift',
    name: 'Lava Rift',
    nameTh: 'รอยแยกลาวา',
    difficulty: 'ยาก',
    difficultyColor: 'text-orange-400',
    image: 'https://images.unsplash.com/photo-1562155618-e1a8bc2eb04f?w=600&q=80',
    pricePerM: 40,
    available: true,
  },
  {
    id: 'shadow-realm',
    name: 'Shadow Realm',
    nameTh: 'อาณาจักรเงา',
    difficulty: 'ยากมาก',
    difficultyColor: 'text-purple-400',
    image: 'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=600&q=80',
    pricePerM: 60,
    available: true,
    tag: 'ใหม่',
  },
  {
    id: 'ocean-depths',
    name: 'Ocean Depths',
    nameTh: 'ใต้สมุทร',
    difficulty: 'ปานกลาง',
    difficultyColor: 'text-blue-400',
    image: 'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=600&q=80',
    pricePerM: 30,
    available: false,
  },
  {
    id: 'sky-islands',
    name: 'Sky Islands',
    nameTh: 'เกาะลอยฟ้า',
    difficulty: 'ยาก',
    difficultyColor: 'text-orange-400',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
    pricePerM: 45,
    available: true,
  },
];

export function getMapSettings(): MapSetting[] {
  if (typeof window === 'undefined') return DEFAULT_MAPS;
  try {
    const raw = localStorage.getItem(MAPS_KEY);
    return raw ? JSON.parse(raw) : DEFAULT_MAPS;
  } catch {
    return DEFAULT_MAPS;
  }
}

export function saveMapSettings(maps: MapSetting[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(MAPS_KEY, JSON.stringify(maps));
}

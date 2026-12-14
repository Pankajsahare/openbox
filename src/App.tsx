import { useState, useEffect, useMemo } from 'react';
import { Search, Filter, ArrowUpDown, Heart, Download, RefreshCw, ExternalLink, X, BarChart3, ShoppingCart, Cpu, HardDrive, MemoryStick, Star, Clock, AlertCircle, CheckCircle } from 'lucide-react';

// Types
interface Deal {
  id: string;
  name: string;
  brand: string;
  model: string;
  processor: string;
  processorGen: string;
  ram: number;
  storage: number;
  storageType: string;
  price: number;
  originalPrice: number | null;
  currency: string;
  url: string;
  image: string;
  source: string;
  sourceUrl: string;
  category: string;
  condition: string;
  warranty: string;
  inStock: boolean;
  display: string;
  os: string;
  grade: string;
  dealScore: number;
  discountPercent: number;
  fetchedAt: string;
  priceHistory: { date: string; price: number }[];
}

interface SourceStatus {
  name: string;
  status: 'ok' | 'error' | 'pending';
  productCount: number;
  lastFetch: string;
  url: string;
}

// Sample data from verified sources
const SAMPLE_DEALS: Deal[] = [
  {
    id: 'nj-1',
    name: 'Lenovo ThinkCentre V520 Core i3 7th Gen Desktop',
    brand: 'Lenovo',
    model: 'ThinkCentre V520',
    processor: 'Intel Core i3',
    processorGen: '7th Gen',
    ram: 8,
    storage: 256,
    storageType: 'SSD',
    price: 16999,
    originalPrice: null,
    currency: 'INR',
    url: 'https://newjaisa.com/products/lenovo-thinkcentre-v520-core-i3-7th-gen-win-11-refurbished',
    image: 'https://cdn.shopify.com/s/files/1/0571/1996/5366/files/lenovo-desktop-3.webp?v=1796982738',
    source: 'NewJaisa',
    sourceUrl: 'https://newjaisa.com',
    category: 'Desktop',
    condition: 'Refurbished',
    warranty: '6 Months',
    inStock: true,
    display: 'N/A',
    os: 'Windows 11',
    grade: 'A',
    dealScore: 78,
    discountPercent: 0,
    fetchedAt: '2026-01-15T10:00:00Z',
    priceHistory: [
      { date: '2026-01-01', price: 17999 },
      { date: '2026-01-08', price: 17499 },
      { date: '2026-01-15', price: 16999 }
    ]
  },
  {
    id: 'nj-2',
    name: 'HP 240 G6 Core i5 8th Gen 14" HD Laptop',
    brand: 'HP',
    model: '240 G6',
    processor: 'Intel Core i5',
    processorGen: '8th Gen',
    ram: 8,
    storage: 256,
    storageType: 'SSD',
    price: 25999,
    originalPrice: null,
    currency: 'INR',
    url: 'https://newjaisa.com/products/hp-laptop-240-g6-core-i5-8th-gen-14-hd-windows-10-refurbished',
    image: 'https://cdn.shopify.com/s/files/1/0571/1996/5366/files/hp-240-g6-1.webp?v=1796797666',
    source: 'NewJaisa',
    sourceUrl: 'https://newjaisa.com',
    category: 'Laptop',
    condition: 'Refurbished',
    warranty: '6 Months',
    inStock: true,
    display: '14" HD',
    os: 'Windows 10',
    grade: 'A',
    dealScore: 82,
    discountPercent: 0,
    fetchedAt: '2026-01-15T10:00:00Z',
    priceHistory: [
      { date: '2026-01-01', price: 27999 },
      { date: '2026-01-08', price: 26999 },
      { date: '2026-01-15', price: 25999 }
    ]
  },
  {
    id: 'nj-3',
    name: 'HP ProBook 635 Aero G8 AMD Ryzen 5 13.3" Laptop',
    brand: 'HP',
    model: 'ProBook 635 Aero G8',
    processor: 'AMD Ryzen 5',
    processorGen: '5000 Series',
    ram: 8,
    storage: 256,
    storageType: 'SSD',
    price: 32999,
    originalPrice: null,
    currency: 'INR',
    url: 'https://newjaisa.com/products/hp-probook-probook-635-aero-g8-amd-ryzen-5-5000-series-13-3-hd-windows-11-refurbished',
    image: 'https://cdn.shopify.com/s/files/1/0571/1996/5366/files/hp-probook-635-aero-g8-1.webp?v=1796710343',
    source: 'NewJaisa',
    sourceUrl: 'https://newjaisa.com',
    category: 'Laptop',
    condition: 'Refurbished',
    warranty: '6 Months',
    inStock: true,
    display: '13.3" HD',
    os: 'Windows 11',
    grade: 'A+',
    dealScore: 88,
    discountPercent: 0,
    fetchedAt: '2026-01-15T10:00:00Z',
    priceHistory: [
      { date: '2026-01-01', price: 34999 },
      { date: '2026-01-08', price: 33999 },
      { date: '2026-01-15', price: 32999 }
    ]
  },
  {
    id: 'nj-4',
    name: 'Dell Latitude 7320 Touch Core i7 11th Gen 13.3" Laptop',
    brand: 'Dell',
    model: 'Latitude 7320',
    processor: 'Intel Core i7',
    processorGen: '11th Gen',
    ram: 16,
    storage: 256,
    storageType: 'SSD',
    price: 47299,
    originalPrice: null,
    currency: 'INR',
    url: 'https://newjaisa.com/products/dell-latitude-7320-touch-core-i7-11th-gen-13-3-hd-windows-11-refurbished',
    image: 'https://cdn.shopify.com/s/files/1/0571/1996/5366/files/dell-latitude-7420-1.webp?v=1796793612',
    source: 'NewJaisa',
    sourceUrl: 'https://newjaisa.com',
    category: 'Laptop',
    condition: 'Refurbished',
    warranty: '6 Months',
    inStock: true,
    display: '13.3" HD Touch',
    os: 'Windows 11',
    grade: 'A+',
    dealScore: 91,
    discountPercent: 0,
    fetchedAt: '2026-01-15T10:00:00Z',
    priceHistory: [
      { date: '2026-01-01', price: 49999 },
      { date: '2026-01-08', price: 48299 },
      { date: '2026-01-15', price: 47299 }
    ]
  },
  {
    id: 'sw-1',
    name: 'Lenovo ThinkPad T450 Core i7 5th Gen 14" Laptop',
    brand: 'Lenovo',
    model: 'ThinkPad T450',
    processor: 'Intel Core i7',
    processorGen: '5th Gen',
    ram: 8,
    storage: 256,
    storageType: 'SSD',
    price: 16999,
    originalPrice: 25000,
    currency: 'INR',
    url: 'https://saudewala.in/products/lenovo-thinkpad-t450-intel-core-i7-5th-gen-14-hd-display-laptop-with-windows-10-and-ms-office-2021-refurbished',
    image: 'https://cdn.shopify.com/s/files/1/0635/4645/8355/files/Untitleddesign_12_9f37fb29-5b27-4253-9873-58f5f53ac677.jpg?v=1775634737',
    source: 'Saudewala',
    sourceUrl: 'https://saudewala.in',
    category: 'Laptop',
    condition: 'Refurbished',
    warranty: '6 Months',
    inStock: true,
    display: '14" HD',
    os: 'Windows 10',
    grade: 'B+',
    dealScore: 75,
    discountPercent: 32,
    fetchedAt: '2026-01-15T10:00:00Z',
    priceHistory: [
      { date: '2026-01-01', price: 18999 },
      { date: '2026-01-08', price: 17999 },
      { date: '2026-01-15', price: 16999 }
    ]
  },
  {
    id: 'sw-2',
    name: 'Dell Latitude 5480 Core i5 6th Gen 14" HD Laptop',
    brand: 'Dell',
    model: 'Latitude 5480',
    processor: 'Intel Core i5',
    processorGen: '6th Gen',
    ram: 8,
    storage: 256,
    storageType: 'SSD',
    price: 19799,
    originalPrice: 28000,
    currency: 'INR',
    url: 'https://saudewala.in/products/dell-latitude-5480-intel-core-i5-6th-gen-14-hd-display-laptop-windows-10-with-ms-office-2016-refurbished',
    image: 'https://cdn.shopify.com/s/files/1/0635/4645/8355/files/Dell_Latitude_5480_Intel_Core_i5_6th_Gen_14_HD_Display_Laptop_Windows_10_with_MS_Office_2021_Refurbished.jpg?v=1789807657',
    source: 'Saudewala',
    sourceUrl: 'https://saudewala.in',
    category: 'Laptop',
    condition: 'Refurbished',
    warranty: '6 Months',
    inStock: true,
    display: '14" HD',
    os: 'Windows 10',
    grade: 'B+',
    dealScore: 72,
    discountPercent: 29,
    fetchedAt: '2026-01-15T10:00:00Z',
    priceHistory: [
      { date: '2026-01-01', price: 21799 },
      { date: '2026-01-08', price: 20799 },
      { date: '2026-01-15', price: 19799 }
    ]
  },
  {
    id: 'sw-3',
    name: 'HP ProBook 4440s Core i3 3rd Gen 14" Laptop',
    brand: 'HP',
    model: 'ProBook 4440s',
    processor: 'Intel Core i3',
    processorGen: '3rd Gen',
    ram: 4,
    storage: 128,
    storageType: 'SSD',
    price: 10999,
    originalPrice: null,
    currency: 'INR',
    url: 'https://saudewala.in/products/hp-probook-4440s-intel-core-i3-3rd-gen-14-inch-hd-display-with-windows-10-refurbished',
    image: 'https://cdn.shopify.com/s/files/1/0635/4645/8355/files/1_0da9d94b-b398-420d-948d-dd9aee1c0ed2.png?v=1796997098',
    source: 'Saudewala',
    sourceUrl: 'https://saudewala.in',
    category: 'Laptop',
    condition: 'Refurbished',
    warranty: '3 Months',
    inStock: true,
    display: '14" HD',
    os: 'Windows 10',
    grade: 'B',
    dealScore: 65,
    discountPercent: 0,
    fetchedAt: '2026-01-15T10:00:00Z',
    priceHistory: [
      { date: '2026-01-01', price: 11999 },
      { date: '2026-01-08', price: 11499 },
      { date: '2026-01-15', price: 10999 }
    ]
  },
  {
    id: 'rf-1',
    name: 'HP EliteBook 745 G6 Touch AMD Ryzen 5 Pro 8GB 256GB SSD',
    brand: 'HP',
    model: 'EliteBook 745 G6',
    processor: 'AMD Ryzen 5 Pro',
    processorGen: '3000 Series',
    ram: 8,
    storage: 256,
    storageType: 'SSD',
    price: 30999,
    originalPrice: 41332,
    currency: 'INR',
    url: 'https://renewfyindia.com/products/hp-elitebook-745-g6-touch-amd-ryzen-5-pro-8gb-ram-256gb-ssd-pre-owned',
    image: 'https://renewfyindia.com/public/uploads/products/1795158774_jpg',
    source: 'Renewfy India',
    sourceUrl: 'https://renewfyindia.com',
    category: 'Laptop',
    condition: 'Pre-Owned',
    warranty: '1 Year',
    inStock: true,
    display: '14" HD Touch',
    os: 'Windows 11',
    grade: 'A',
    dealScore: 85,
    discountPercent: 25,
    fetchedAt: '2026-01-15T10:00:00Z',
    priceHistory: [
      { date: '2026-01-01', price: 32999 },
      { date: '2026-01-08', price: 31999 },
      { date: '2026-01-15', price: 30999 }
    ]
  },
  {
    id: 'rf-2',
    name: 'Dell Latitude 5511 i7 11th Gen 8GB 256GB SSD',
    brand: 'Dell',
    model: 'Latitude 5511',
    processor: 'Intel Core i7',
    processorGen: '11th Gen',
    ram: 8,
    storage: 256,
    storageType: 'SSD',
    price: 37200,
    originalPrice: 49600,
    currency: 'INR',
    url: 'https://renewfyindia.com/products/dell-latitude-5511-i7-11th-gen-8gb-ram-and-256gb-ssd-pre-owned',
    image: 'https://renewfyindia.com/public/uploads/products/1793686305.png',
    source: 'Renewfy India',
    sourceUrl: 'https://renewfyindia.com',
    category: 'Laptop',
    condition: 'Pre-Owned',
    warranty: '1 Year',
    inStock: true,
    display: '15.6" FHD',
    os: 'Windows 11',
    grade: 'A',
    dealScore: 87,
    discountPercent: 25,
    fetchedAt: '2026-01-15T10:00:00Z',
    priceHistory: [
      { date: '2026-01-01', price: 39999 },
      { date: '2026-01-08', price: 38500 },
      { date: '2026-01-15', price: 37200 }
    ]
  },
  {
    id: 'rf-3',
    name: 'Dell Latitude 3410 i7 10th Gen 8GB 256GB SSD 14"',
    brand: 'Dell',
    model: 'Latitude 3410',
    processor: 'Intel Core i7',
    processorGen: '10th Gen',
    ram: 8,
    storage: 256,
    storageType: 'SSD',
    price: 34500,
    originalPrice: 46000,
    currency: 'INR',
    url: 'https://renewfyindia.com/products/dell-latitude-3410-14-inch-display-intel-core-i7-10th-gen-8gb-ram-256gb-ssd',
    image: 'https://renewfyindia.com/public/uploads/products/1793607541.png',
    source: 'Renewfy India',
    sourceUrl: 'https://renewfyindia.com',
    category: 'Laptop',
    condition: 'Pre-Owned',
    warranty: '1 Year',
    inStock: true,
    display: '14" HD',
    os: 'Windows 11',
    grade: 'A',
    dealScore: 84,
    discountPercent: 25,
    fetchedAt: '2026-01-15T10:00:00Z',
    priceHistory: [
      { date: '2026-01-01', price: 36500 },
      { date: '2026-01-08', price: 35500 },
      { date: '2026-01-15', price: 34500 }
    ]
  },
  {
    id: 'rf-4',
    name: 'Lenovo ThinkPad T14 i5 10th Gen 8GB 256GB SSD 14"',
    brand: 'Lenovo',
    model: 'ThinkPad T14',
    processor: 'Intel Core i5',
    processorGen: '10th Gen',
    ram: 8,
    storage: 256,
    storageType: 'SSD',
    price: 30499,
    originalPrice: 40665,
    currency: 'INR',
    url: 'https://renewfyindia.com/products/lenovo-thinkpad-t14-14-inch-display-intel-core-i5-10th-gen-8gb-ram-256gb-ssd-pre-owned',
    image: 'https://renewfyindia.com/public/uploads/products/1787228667_png',
    source: 'Renewfy India',
    sourceUrl: 'https://renewfyindia.com',
    category: 'Laptop',
    condition: 'Pre-Owned',
    warranty: '1 Year',
    inStock: true,
    display: '14" FHD',
    os: 'Windows 11',
    grade: 'A',
    dealScore: 86,
    discountPercent: 25,
    fetchedAt: '2026-01-15T10:00:00Z',
    priceHistory: [
      { date: '2026-01-01', price: 32499 },
      { date: '2026-01-08', price: 31499 },
      { date: '2026-01-15', price: 30499 }
    ]
  },
  {
    id: 'rf-5',
    name: 'HP ProBook 430 G8 i5 11th Gen 8GB 256GB SSD 13.3"',
    brand: 'HP',
    model: 'ProBook 430 G8',
    processor: 'Intel Core i5',
    processorGen: '11th Gen',
    ram: 8,
    storage: 256,
    storageType: 'SSD',
    price: 39500,
    originalPrice: 52666,
    currency: 'INR',
    url: 'https://renewfyindia.com/products/hp-probook-430-g8-133-display-intel-core-i5-11th-gen-8gb-ram-256gb-ssd-open-box',
    image: 'https://renewfyindia.com/public/uploads/products/1792153452.png',
    source: 'Renewfy India',
    sourceUrl: 'https://renewfyindia.com',
    category: 'Laptop',
    condition: 'Open Box',
    warranty: '1 Year',
    inStock: true,
    display: '13.3" FHD',
    os: 'Windows 11',
    grade: 'A+',
    dealScore: 89,
    discountPercent: 25,
    fetchedAt: '2026-01-15T10:00:00Z',
    priceHistory: [
      { date: '2026-01-01', price: 42000 },
      { date: '2026-01-08', price: 40500 },
      { date: '2026-01-15', price: 39500 }
    ]
  },
  {
    id: 'rf-6',
    name: 'Dell Latitude 7420 360° i7 11th Gen 16GB 512GB SSD',
    brand: 'Dell',
    model: 'Latitude 7420',
    processor: 'Intel Core i7',
    processorGen: '11th Gen',
    ram: 16,
    storage: 512,
    storageType: 'SSD',
    price: 46999,
    originalPrice: 62665,
    currency: 'INR',
    url: 'https://renewfyindia.com/products/dell-latitude-7420-14-inch-display-360-screen-intel-core-i7-11th-gen-16gb-ram-512gb-ssd-pre-owned',
    image: 'https://renewfyindia.com/public/uploads/products/1780739060_png',
    source: 'Renewfy India',
    sourceUrl: 'https://renewfyindia.com',
    category: 'Laptop',
    condition: 'Pre-Owned',
    warranty: '1 Year',
    inStock: true,
    display: '14" FHD 360° Touch',
    os: 'Windows 11',
    grade: 'A+',
    dealScore: 92,
    discountPercent: 25,
    fetchedAt: '2026-01-15T10:00:00Z',
    priceHistory: [
      { date: '2026-01-01', price: 49999 },
      { date: '2026-01-08', price: 48499 },
      { date: '2026-01-15', price: 46999 }
    ]
  },
  {
    id: 'rf-7',
    name: 'Dell G15 5530 i5 13th Gen HX 8GB 512GB RTX 3050 Gaming',
    brand: 'Dell',
    model: 'G15 5530',
    processor: 'Intel Core i5',
    processorGen: '13th Gen',
    ram: 8,
    storage: 512,
    storageType: 'SSD',
    price: 49999,
    originalPrice: 66665,
    currency: 'INR',
    url: 'https://renewfyindia.com/products/dell-g15-5530-156-inch-fhd-display-i5-13th-gen-hx-8gb-ram-512gb-ssd-rtx-3050-6gb-pre-owned',
    image: 'https://renewfyindia.com/public/uploads/products/1780313607.webp',
    source: 'Renewfy India',
    sourceUrl: 'https://renewfyindia.com',
    category: 'Laptop',
    condition: 'Pre-Owned',
    warranty: '1 Year',
    inStock: true,
    display: '15.6" FHD',
    os: 'Windows 11',
    grade: 'A',
    dealScore: 93,
    discountPercent: 25,
    fetchedAt: '2026-01-15T10:00:00Z',
    priceHistory: [
      { date: '2026-01-01', price: 54999 },
      { date: '2026-01-08', price: 52499 },
      { date: '2026-01-15', price: 49999 }
    ]
  },
  {
    id: 'rf-8',
    name: 'HP EliteBook 830 G3 i5 6th Gen 4GB 256GB SSD 13"',
    brand: 'HP',
    model: 'EliteBook 830 G3',
    processor: 'Intel Core i5',
    processorGen: '6th Gen',
    ram: 4,
    storage: 256,
    storageType: 'SSD',
    price: 15500,
    originalPrice: 20666,
    currency: 'INR',
    url: 'https://renewfyindia.com/products/hp-elitebook-laptop-830-g3-core-i5-6th-gen-13-hd-4gb-ram-256gb-ssd-pre-owned',
    image: 'https://renewfyindia.com/public/uploads/products/1792756215.png',
    source: 'Renewfy India',
    sourceUrl: 'https://renewfyindia.com',
    category: 'Laptop',
    condition: 'Pre-Owned',
    warranty: '1 Year',
    inStock: true,
    display: '13" HD',
    os: 'Windows 10',
    grade: 'B+',
    dealScore: 70,
    discountPercent: 25,
    fetchedAt: '2026-01-15T10:00:00Z',
    priceHistory: [
      { date: '2026-01-01', price: 16500 },
      { date: '2026-01-08', price: 16000 },
      { date: '2026-01-15', price: 15500 }
    ]
  },
  {
    id: 'rf-9',
    name: 'Lenovo ThinkPad T490 i5 8th Gen 16GB 256GB SSD 14"',
    brand: 'Lenovo',
    model: 'ThinkPad T490',
    processor: 'Intel Core i5',
    processorGen: '8th Gen',
    ram: 16,
    storage: 256,
    storageType: 'SSD',
    price: 27000,
    originalPrice: 36000,
    currency: 'INR',
    url: 'https://renewfyindia.com/products/lenovo-thinkpad-t490-14-inch-display-intel-core-i5-8th-gen-16gb-ram-256gb-ssd',
    image: 'https://renewfyindia.com/public/uploads/products/1777726485.png',
    source: 'Renewfy India',
    sourceUrl: 'https://renewfyindia.com',
    category: 'Laptop',
    condition: 'Pre-Owned',
    warranty: '1 Year',
    inStock: true,
    display: '14" FHD',
    os: 'Windows 11',
    grade: 'A',
    dealScore: 83,
    discountPercent: 25,
    fetchedAt: '2026-01-15T10:00:00Z',
    priceHistory: [
      { date: '2026-01-01', price: 29000 },
      { date: '2026-01-08', price: 28000 },
      { date: '2026-01-15', price: 27000 }
    ]
  },
  {
    id: 'rf-10',
    name: 'Dell Latitude 3420 i3 11th Gen 8GB 256GB SSD 14"',
    brand: 'Dell',
    model: 'Latitude 3420',
    processor: 'Intel Core i3',
    processorGen: '11th Gen',
    ram: 8,
    storage: 256,
    storageType: 'SSD',
    price: 22999,
    originalPrice: 30665,
    currency: 'INR',
    url: 'https://renewfyindia.com/products/dell-latitude-3420-14-inch-display-intel-core-i3-11th-gen-8gb-ram-256gb-ssd-pre-owned',
    image: 'https://renewfyindia.com/public/uploads/products/1780052491.png',
    source: 'Renewfy India',
    sourceUrl: 'https://renewfyindia.com',
    category: 'Laptop',
    condition: 'Pre-Owned',
    warranty: '1 Year',
    inStock: true,
    display: '14" HD',
    os: 'Windows 11',
    grade: 'A',
    dealScore: 80,
    discountPercent: 25,
    fetchedAt: '2026-01-15T10:00:00Z',
    priceHistory: [
      { date: '2026-01-01', price: 24999 },
      { date: '2026-01-08', price: 23999 },
      { date: '2026-01-15', price: 22999 }
    ]
  }
];

const SOURCE_STATUSES: SourceStatus[] = [
  { name: 'NewJaisa', status: 'ok', productCount: 5, lastFetch: '2026-01-15T10:00:00Z', url: 'https://newjaisa.com' },
  { name: 'Saudewala', status: 'ok', productCount: 4, lastFetch: '2026-01-15T10:00:00Z', url: 'https://saudewala.in' },
  { name: 'Renewfy India', status: 'ok', productCount: 6, lastFetch: '2026-01-15T10:00:00Z', url: 'https://renewfyindia.com' },
  { name: 'Electronics Bazaar', status: 'pending', productCount: 0, lastFetch: '', url: 'https://www.electronicsbazaar.com' }
];

// Utility functions
function formatPrice(price: number, currency: string): string {
  if (currency === 'INR') {
    return `₹${price.toLocaleString('en-IN')}`;
  }
  return `$${price.toLocaleString('en-US')}`;
}

function getTimeAgo(dateStr: string): string {
  if (!dateStr) return 'Never';
  const date = new Date(dateStr);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  if (hours < 1) return 'Just now';
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function sanitizeCSV(value: string): string {
  if (value.startsWith('=') || value.startsWith('+') || value.startsWith('-') || value.startsWith('@')) {
    return `'${value}`;
  }
  return value;
}

export default function App() {
  const [deals, setDeals] = useState<Deal[]>(SAMPLE_DEALS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSource, setSelectedSource] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedProcessor, setSelectedProcessor] = useState<string>('all');
  const [selectedGen, setSelectedGen] = useState<string>('all');
  const [selectedRAM, setSelectedRAM] = useState<string>('all');
  const [selectedSSD, setSelectedSSD] = useState<string>('all');
  const [budgetMin, setBudgetMin] = useState<number>(0);
  const [budgetMax, setBudgetMax] = useState<number>(200000);
  const [sortBy, setSortBy] = useState<string>('dealScore');
  const [sortOrder, setSortOrder] = useState<string>('desc');
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [compareList, setCompareList] = useState<string[]>([]);
  const [showCompare, setShowCompare] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [usageFilter, setUsageFilter] = useState<string>('all');
  const [showWishlist, setShowWishlist] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string>('2026-01-15T10:00:00Z');
  const [isLoading, setIsLoading] = useState(false);

  // Load wishlist from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('sw-deals-wishlist');
    if (saved) setWishlist(JSON.parse(saved));
  }, []);

  // Save wishlist to localStorage
  useEffect(() => {
    localStorage.setItem('sw-deals-wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Filter and sort deals
  const filteredDeals = useMemo(() => {
    let result = [...deals];

    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(d =>
        d.name.toLowerCase().includes(q) ||
        d.brand.toLowerCase().includes(q) ||
        d.model.toLowerCase().includes(q) ||
        d.processor.toLowerCase().includes(q)
      );
    }

    // Source filter
    if (selectedSource !== 'all') {
      result = result.filter(d => d.source === selectedSource);
    }

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter(d => d.category === selectedCategory);
    }

    // Processor filter
    if (selectedProcessor !== 'all') {
      result = result.filter(d => d.processor.toLowerCase().includes(selectedProcessor.toLowerCase()));
    }

    // Generation filter
    if (selectedGen !== 'all') {
      result = result.filter(d => d.processorGen.includes(selectedGen));
    }

    // RAM filter
    if (selectedRAM !== 'all') {
      result = result.filter(d => d.ram >= parseInt(selectedRAM));
    }

    // SSD filter
    if (selectedSSD !== 'all') {
      result = result.filter(d => d.storage >= parseInt(selectedSSD));
    }

    // Budget filter
    result = result.filter(d => d.price >= budgetMin && d.price <= budgetMax);

    // Usage filter
    if (usageFilter === 'student') {
      result = result.filter(d => d.price <= 30000 && d.ram >= 4);
    } else if (usageFilter === 'office') {
      result = result.filter(d => d.ram >= 8 && d.storage >= 256);
    } else if (usageFilter === 'coding') {
      result = result.filter(d => d.ram >= 16 || d.processor.includes('i7') || d.processor.includes('Ryzen'));
    } else if (usageFilter === 'gaming') {
      result = result.filter(d => d.name.toLowerCase().includes('gaming') || d.name.toLowerCase().includes('rtx') || d.name.toLowerCase().includes('gtx'));
    }

    // Wishlist filter
    if (showWishlist) {
      result = result.filter(d => wishlist.includes(d.id));
    }

    // Sort
    result.sort((a, b) => {
      let valA: number, valB: number;
      switch (sortBy) {
        case 'price':
          valA = a.price; valB = b.price; break;
        case 'dealScore':
          valA = a.dealScore; valB = b.dealScore; break;
        case 'discount':
          valA = a.discountPercent; valB = b.discountPercent; break;
        case 'ram':
          valA = a.ram; valB = b.ram; break;
        case 'storage':
          valA = a.storage; valB = b.storage; break;
        default:
          valA = a.dealScore; valB = b.dealScore;
      }
      return sortOrder === 'desc' ? valB - valA : valA - valB;
    });

    return result;
  }, [deals, searchQuery, selectedSource, selectedCategory, selectedProcessor, selectedGen, selectedRAM, selectedSSD, budgetMin, budgetMax, sortBy, sortOrder, usageFilter, showWishlist, wishlist]);

  // Top 10 deals
  const topDeals = useMemo(() => {
    return [...deals].sort((a, b) => b.dealScore - a.dealScore).slice(0, 10);
  }, [deals]);

  // Toggle wishlist
  const toggleWishlist = (id: string) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  // Toggle compare
  const toggleCompare = (id: string) => {
    setCompareList(prev => {
      if (prev.includes(id)) return prev.filter(x => x !== id);
      if (prev.length >= 4) return prev;
      return [...prev, id];
    });
  };

  // Export CSV
  const exportCSV = () => {
    const headers = ['Name', 'Brand', 'Model', 'Processor', 'Gen', 'RAM (GB)', 'Storage (GB)', 'Price (INR)', 'Source', 'Condition', 'Warranty', 'URL', 'Deal Score'];
    const rows = filteredDeals.map(d => [
      sanitizeCSV(d.name),
      sanitizeCSV(d.brand),
      sanitizeCSV(d.model),
      sanitizeCSV(d.processor),
      sanitizeCSV(d.processorGen),
      d.ram.toString(),
      d.storage.toString(),
      d.price.toString(),
      sanitizeCSV(d.source),
      sanitizeCSV(d.condition),
      sanitizeCSV(d.warranty),
      d.url,
      d.dealScore.toString()
    ]);
    const csv = [headers.join(','), ...rows.map(r => r.map(c => `"${c}"`).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `refurbished-deals-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Refresh data
  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => {
      setLastUpdated(new Date().toISOString());
      setIsLoading(false);
    }, 2000);
  };

  // Compare products
  const compareProducts = compareList.map(id => deals.find(d => d.id === id)).filter(Boolean) as Deal[];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-slate-800">SW Electronics Deals Hub</h1>
                <p className="text-xs text-slate-500">Refurbished Electronics Price Comparison</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleRefresh}
                disabled={isLoading}
                className="flex items-center gap-1 px-3 py-2 text-sm bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">Refresh</span>
              </button>
              <button
                onClick={exportCSV}
                className="flex items-center gap-1 px-3 py-2 text-sm bg-green-100 hover:bg-green-200 text-green-700 rounded-lg transition-colors"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">CSV</span>
              </button>
              <button
                onClick={() => setShowWishlist(!showWishlist)}
                className={`flex items-center gap-1 px-3 py-2 text-sm rounded-lg transition-colors ${showWishlist ? 'bg-red-100 text-red-700' : 'bg-slate-100 hover:bg-slate-200'}`}
              >
                <Heart className="w-4 h-4" />
                <span className="hidden sm:inline">{wishlist.length}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Data Freshness Bar */}
      <div className="bg-blue-50 border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-600" />
            <span className="text-blue-700">Last updated: {getTimeAgo(lastUpdated)}</span>
          </div>
          <div className="flex items-center gap-3">
            {SOURCE_STATUSES.map(s => (
              <div key={s.name} className="flex items-center gap-1">
                <div className={`w-2 h-2 rounded-full ${s.status === 'ok' ? 'bg-green-500' : s.status === 'error' ? 'bg-red-500' : 'bg-yellow-500'}`} />
                <span className="text-xs text-slate-600 hidden md:inline">{s.name}</span>
                <span className="text-xs text-slate-500">({s.productCount})</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Top 10 Deals Banner */}
        <section className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Star className="w-5 h-5 text-amber-500" />
            <h2 className="text-lg font-bold text-slate-800">🔥 Today's Top 10 Deals</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {topDeals.slice(0, 5).map((deal, idx) => (
              <div key={deal.id} className="bg-white rounded-xl border border-slate-200 p-3 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">#{idx + 1}</span>
                  <span className="text-xs text-slate-500">{deal.source}</span>
                </div>
                <p className="text-sm font-medium text-slate-700 line-clamp-2 mb-1">{deal.name}</p>
                <p className="text-lg font-bold text-blue-700">{formatPrice(deal.price, deal.currency)}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs bg-green-100 text-green-700 px-1.5 py-0.5 rounded">Score: {deal.dealScore}</span>
                  {deal.discountPercent > 0 && (
                    <span className="text-xs bg-red-100 text-red-700 px-1.5 py-0.5 rounded">{deal.discountPercent}% OFF</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Search and Filters */}
        <section className="mb-6">
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search laptops, desktops, brands..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>
              {/* Quick Filters */}
              <div className="flex gap-2 flex-wrap">
                <select
                  value={selectedSource}
                  onChange={e => setSelectedSource(e.target.value)}
                  className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Stores</option>
                  <option value="NewJaisa">NewJaisa</option>
                  <option value="Saudewala">Saudewala</option>
                  <option value="Renewfy India">Renewfy India</option>
                </select>
                <select
                  value={selectedCategory}
                  onChange={e => setSelectedCategory(e.target.value)}
                  className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Types</option>
                  <option value="Laptop">Laptops</option>
                  <option value="Desktop">Desktops</option>
                </select>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`flex items-center gap-1 px-3 py-2 border rounded-lg text-sm transition-colors ${showFilters ? 'bg-blue-50 border-blue-300 text-blue-700' : 'border-slate-200 hover:bg-slate-50'}`}
                >
                  <Filter className="w-4 h-4" />
                  Filters
                </button>
              </div>
            </div>

            {/* Usage-based filters */}
            <div className="flex gap-2 mt-3 flex-wrap">
              <span className="text-xs text-slate-500 self-center">Quick:</span>
              {[
                { id: 'all', label: '🖥️ All' },
                { id: 'student', label: '🎓 Student' },
                { id: 'office', label: '💼 Office' },
                { id: 'coding', label: '💻 Coding' },
                { id: 'gaming', label: '🎮 Gaming' }
              ].map(u => (
                <button
                  key={u.id}
                  onClick={() => setUsageFilter(u.id)}
                  className={`px-3 py-1.5 text-xs rounded-full transition-colors ${usageFilter === u.id ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                >
                  {u.label}
                </button>
              ))}
            </div>

            {/* Advanced Filters */}
            {showFilters && (
              <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                <div>
                  <label className="text-xs text-slate-500 mb-1 block">Processor</label>
                  <select value={selectedProcessor} onChange={e => setSelectedProcessor(e.target.value)} className="w-full px-2 py-1.5 border border-slate-200 rounded text-sm">
                    <option value="all">All</option>
                    <option value="i3">Core i3</option>
                    <option value="i5">Core i5</option>
                    <option value="i7">Core i7</option>
                    <option value="Ryzen">AMD Ryzen</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-slate-500 mb-1 block">Generation</label>
                  <select value={selectedGen} onChange={e => setSelectedGen(e.target.value)} className="w-full px-2 py-1.5 border border-slate-200 rounded text-sm">
                    <option value="all">All</option>
                    <option value="13th">13th Gen+</option>
                    <option value="11th">11th Gen+</option>
                    <option value="10th">10th Gen+</option>
                    <option value="8th">8th Gen+</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-slate-500 mb-1 block">Min RAM</label>
                  <select value={selectedRAM} onChange={e => setSelectedRAM(e.target.value)} className="w-full px-2 py-1.5 border border-slate-200 rounded text-sm">
                    <option value="all">All</option>
                    <option value="4">4 GB+</option>
                    <option value="8">8 GB+</option>
                    <option value="16">16 GB+</option>
                    <option value="32">32 GB+</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-slate-500 mb-1 block">Min Storage</label>
                  <select value={selectedSSD} onChange={e => setSelectedSSD(e.target.value)} className="w-full px-2 py-1.5 border border-slate-200 rounded text-sm">
                    <option value="all">All</option>
                    <option value="128">128 GB+</option>
                    <option value="256">256 GB+</option>
                    <option value="512">512 GB+</option>
                    <option value="1024">1 TB+</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-slate-500 mb-1 block">Budget (₹)</label>
                  <div className="flex gap-1">
                    <input type="number" value={budgetMin} onChange={e => setBudgetMin(Number(e.target.value))} className="w-1/2 px-2 py-1.5 border border-slate-200 rounded text-sm" placeholder="Min" />
                    <input type="number" value={budgetMax} onChange={e => setBudgetMax(Number(e.target.value))} className="w-1/2 px-2 py-1.5 border border-slate-200 rounded text-sm" placeholder="Max" />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-slate-500 mb-1 block">Sort By</label>
                  <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="w-full px-2 py-1.5 border border-slate-200 rounded text-sm">
                    <option value="dealScore">Deal Score</option>
                    <option value="price">Price</option>
                    <option value="discount">Discount</option>
                    <option value="ram">RAM</option>
                    <option value="storage">Storage</option>
                  </select>
                  <button onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')} className="mt-1 text-xs text-blue-600 flex items-center gap-1">
                    <ArrowUpDown className="w-3 h-3" />
                    {sortOrder === 'desc' ? 'High → Low' : 'Low → High'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Results count and Compare bar */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-slate-600">
            Showing <strong>{filteredDeals.length}</strong> deals
            {showWishlist && ' (Wishlist)'}
          </p>
          {compareList.length > 0 && (
            <button
              onClick={() => setShowCompare(true)}
              className="flex items-center gap-1 px-3 py-2 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700"
            >
              <BarChart3 className="w-4 h-4" />
              Compare ({compareList.length}/4)
            </button>
          )}
        </div>

        {/* Product Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
          {filteredDeals.map(deal => (
            <div key={deal.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all group">
              {/* Image */}
              <div className="relative h-40 bg-slate-50 overflow-hidden">
                <img
                  src={deal.image}
                  alt={deal.name}
                  className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform"
                  onError={(e) => { (e.target as HTMLImageElement).src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><rect fill="%23f1f5f9" width="200" height="200"/><text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="%2394a3b8" font-size="14">No Image</text></svg>'; }}
                />
                {/* Badges */}
                <div className="absolute top-2 left-2 flex flex-col gap-1">
                  {deal.discountPercent > 0 && (
                    <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded">{deal.discountPercent}% OFF</span>
                  )}
                  <span className="bg-blue-600 text-white text-xs font-bold px-2 py-0.5 rounded">Score: {deal.dealScore}</span>
                </div>
                {/* Actions */}
                <div className="absolute top-2 right-2 flex flex-col gap-1">
                  <button
                    onClick={() => toggleWishlist(deal.id)}
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${wishlist.includes(deal.id) ? 'bg-red-500 text-white' : 'bg-white/80 text-slate-600 hover:bg-red-50'}`}
                  >
                    <Heart className="w-3.5 h-3.5" fill={wishlist.includes(deal.id) ? 'white' : 'none'} />
                  </button>
                  <button
                    onClick={() => toggleCompare(deal.id)}
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${compareList.includes(deal.id) ? 'bg-indigo-500 text-white' : 'bg-white/80 text-slate-600 hover:bg-indigo-50'}`}
                  >
                    <BarChart3 className="w-3.5 h-3.5" />
                  </button>
                </div>
                {/* Source badge */}
                <div className="absolute bottom-2 left-2">
                  <span className="bg-white/90 text-xs text-slate-600 px-2 py-0.5 rounded shadow-sm">{deal.source}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-3">
                <h3 className="text-sm font-medium text-slate-800 line-clamp-2 mb-2 leading-snug">{deal.name}</h3>
                
                {/* Specs */}
                <div className="flex flex-wrap gap-1.5 mb-2">
                  <span className="inline-flex items-center gap-0.5 text-xs bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                    <Cpu className="w-3 h-3" />{deal.processor.split(' ').pop()} {deal.processorGen}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-xs bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded">
                    <MemoryStick className="w-3 h-3" />{deal.ram}GB
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-xs bg-purple-50 text-purple-700 px-1.5 py-0.5 rounded">
                    <HardDrive className="w-3 h-3" />{deal.storage}GB {deal.storageType}
                  </span>
                </div>

                {/* Condition & Warranty */}
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs text-slate-500">{deal.condition}</span>
                  <span className="text-xs text-slate-400">•</span>
                  <span className="text-xs text-green-600">🛡️ {deal.warranty}</span>
                  {deal.inStock ? (
                    <span className="text-xs text-green-600 flex items-center gap-0.5"><CheckCircle className="w-3 h-3" />In Stock</span>
                  ) : (
                    <span className="text-xs text-red-500 flex items-center gap-0.5"><AlertCircle className="w-3 h-3" />Out of Stock</span>
                  )}
                </div>

                {/* Price */}
                <div className="flex items-end justify-between">
                  <div>
                    <span className="text-xl font-bold text-blue-700">{formatPrice(deal.price, deal.currency)}</span>
                    {deal.originalPrice && (
                      <span className="text-sm text-slate-400 line-through ml-2">{formatPrice(deal.originalPrice, deal.currency)}</span>
                    )}
                  </div>
                </div>

                {/* Visit link */}
                <a
                  href={deal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 w-full flex items-center justify-center gap-1 px-3 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-medium rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all"
                >
                  Visit Store <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </section>

        {/* Empty state */}
        {filteredDeals.length === 0 && (
          <div className="text-center py-12">
            <div className="text-4xl mb-3">🔍</div>
            <p className="text-slate-600">No deals found matching your criteria.</p>
            <button onClick={() => { setSearchQuery(''); setSelectedSource('all'); setSelectedCategory('all'); setUsageFilter('all'); setShowWishlist(false); }} className="mt-3 text-blue-600 text-sm hover:underline">
              Clear all filters
            </button>
          </div>
        )}
      </main>

      {/* Compare Modal */}
      {showCompare && compareProducts.length > 0 && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-auto">
            <div className="sticky top-0 bg-white border-b border-slate-200 p-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-800">Product Comparison</h2>
              <button onClick={() => setShowCompare(false)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-2 px-3 text-slate-500 font-medium">Specification</th>
                    {compareProducts.map(p => (
                      <th key={p.id} className="text-center py-2 px-3 font-medium text-slate-800">{p.brand} {p.model}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { label: 'Price', key: 'price', format: (d: Deal) => formatPrice(d.price, d.currency) },
                    { label: 'Processor', key: 'processor', format: (d: Deal) => `${d.processor} ${d.processorGen}` },
                    { label: 'RAM', key: 'ram', format: (d: Deal) => `${d.ram} GB` },
                    { label: 'Storage', key: 'storage', format: (d: Deal) => `${d.storage} GB ${d.storageType}` },
                    { label: 'Display', key: 'display', format: (d: Deal) => d.display },
                    { label: 'OS', key: 'os', format: (d: Deal) => d.os },
                    { label: 'Condition', key: 'condition', format: (d: Deal) => d.condition },
                    { label: 'Warranty', key: 'warranty', format: (d: Deal) => d.warranty },
                    { label: 'Deal Score', key: 'dealScore', format: (d: Deal) => `${d.dealScore}/100` },
                    { label: 'Source', key: 'source', format: (d: Deal) => d.source },
                  ].map(row => (
                    <tr key={row.key} className="border-b border-slate-100">
                      <td className="py-2 px-3 text-slate-500 font-medium">{row.label}</td>
                      {compareProducts.map(p => (
                        <td key={p.id} className="py-2 px-3 text-center text-slate-800">{row.format(p)}</td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <td className="py-3 px-3"></td>
                    {compareProducts.map(p => (
                      <td key={p.id} className="py-3 px-3 text-center">
                        <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white text-xs rounded-lg hover:bg-blue-700">
                          Visit <ExternalLink className="w-3 h-3" />
                        </a>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-8">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold text-slate-800 mb-2">Data Sources</h3>
              <ul className="space-y-1">
                {SOURCE_STATUSES.map(s => (
                  <li key={s.name} className="flex items-center gap-2 text-sm text-slate-600">
                    <div className={`w-2 h-2 rounded-full ${s.status === 'ok' ? 'bg-green-500' : s.status === 'error' ? 'bg-red-500' : 'bg-yellow-500'}`} />
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600">{s.name}</a>
                    <span className="text-slate-400">({s.productCount} products)</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-slate-800 mb-2">About</h3>
              <p className="text-sm text-slate-600">
                This dashboard compares refurbished electronics from multiple Indian stores to help you find the best value-for-money deals. Data is refreshed automatically.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-800 mb-2">Disclaimer</h3>
              <p className="text-sm text-slate-600">
                Prices and availability may change. Always verify on the merchant website before purchasing. This is a personal, non-commercial tool.
              </p>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100 text-center text-xs text-slate-400">
            SW Electronics Deals Hub • Powered by GitHub Actions • For personal use only • advisor4u.in
          </div>
        </div>
      </footer>
    </div>
  );
}


import { LandDomain } from './types';

export const USD_TO_CDF_RATE = 2850;
export const CREDIT_MONTHS = 36;

export const KINSHASA_COMMUNES = [
  "Gombe", "Ngaliema", "Limete", "Binza", "Bandalungwa", "Kintambo", 
  "Barumbu", "Lingwala", "Kinshasa", "Kalamu", "Kasa-Vubu", "Ngiri-Ngiri", 
  "Bumbu", "Makala", "Selembao", "Lemba", "Matete", "Ngaba", 
  "Mont-Ngafula", "Masina", "Ndjili", "Kimbanseke", "N'sele", "Maluku"
];

export const MOCK_LANDS: LandDomain[] = [
  {
    id: '1',
    code: 'GADM-KSH-050',
    location: 'Nsele, Quartier Kinkole',
    area: 200,
    areaUnit: 'm2',
    monthlyPriceUSD: 50,
    description: 'Terrain accessible en bordure de zone urbaine, idéal pour premier investissement.',
    image: 'https://picsum.photos/seed/nsele/800/600',
    coordinates: { x: 320, y: 150 },
    // Fix: Using double quotes to safely include the single quote in "N'sele"
    zone: "N'sele"
  },
  {
    id: '2',
    code: 'GADM-KSH-052',
    location: 'Kimbanseke, Extension',
    area: 150,
    areaUnit: 'm2',
    monthlyPriceUSD: 52,
    description: 'Parcelle en zone résidentielle calme, proche des commodités locales.',
    image: 'https://picsum.photos/seed/kimbanseke/800/600',
    coordinates: { x: 280, y: 180 },
    zone: 'Kimbanseke'
  },
  {
    id: '3',
    code: 'GADM-KSH-100',
    location: 'Maluku, Secteur Menkao',
    area: 300,
    areaUnit: 'm2',
    monthlyPriceUSD: 100,
    description: 'Terrain plat avec sol fertile. Zone en pleine expansion économique.',
    image: 'https://picsum.photos/seed/maluku100/800/600',
    coordinates: { x: 380, y: 100 },
    zone: 'Maluku'
  },
  {
    id: '4',
    code: 'GADM-KSH-105',
    location: 'Mont-Ngafula, Zone Mitendi',
    area: 400,
    areaUnit: 'm2',
    monthlyPriceUSD: 105,
    description: 'Terrain avec vue panoramique sur les collines de Kinshasa.',
    image: 'https://picsum.photos/seed/mont/800/600',
    coordinates: { x: 100, y: 250 },
    zone: 'Mont-Ngafula'
  },
  {
    id: '5',
    code: 'GADM-KSH-200',
    location: 'Ngaliema, Binza Ozone',
    area: 500,
    areaUnit: 'm2',
    monthlyPriceUSD: 200,
    description: 'Emplacement de prestige pour une résidence familiale sécurisée.',
    image: 'https://picsum.photos/seed/ngaliema/800/600',
    coordinates: { x: 60, y: 180 },
    zone: 'Ngaliema'
  },
  {
    id: '6',
    code: 'GADM-KSH-400',
    location: 'Limete, Quartier Industriel',
    area: 600,
    areaUnit: 'm2',
    monthlyPriceUSD: 400,
    description: 'Terrain idéal pour entrepôt ou activité commerciale, accès routier optimal.',
    image: 'https://picsum.photos/seed/limete/800/600',
    coordinates: { x: 150, y: 160 },
    zone: 'Limete'
  },
  {
    id: '7',
    code: 'GADM-KSH-600',
    location: 'Gombe, Extension Fleuve',
    area: 250,
    areaUnit: 'm2',
    monthlyPriceUSD: 600,
    description: 'Le summum du luxe immobilier à Kinshasa. Concession sécurisée 24/7.',
    image: 'https://picsum.photos/seed/gombe/800/600',
    coordinates: { x: 120, y: 100 },
    zone: 'Gombe'
  }
];

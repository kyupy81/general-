
import React from 'react';
import { LandDomain } from '../types';
import { USD_TO_CDF_RATE, CREDIT_MONTHS } from '../constants';

interface LandCardProps {
  land: LandDomain;
  onSelect: (land: LandDomain) => void;
}

const LandCard: React.FC<LandCardProps> = ({ land, onSelect }) => {
  const totalPriceUSD = land.monthlyPriceUSD * CREDIT_MONTHS;
  const monthlyPaymentCDF = (land.monthlyPriceUSD * USD_TO_CDF_RATE).toLocaleString();

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 border border-stone-100 flex flex-col h-full group">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={land.image} 
          alt={land.location} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
        />
        <div className="absolute top-3 right-3 bg-emerald-600 text-white px-3 py-1 rounded-lg text-[10px] font-black shadow-lg uppercase tracking-tighter">
          {land.code}
        </div>
        <div className="absolute bottom-3 left-3 bg-stone-900/80 backdrop-blur-md text-white px-3 py-1 rounded-lg text-[10px] font-bold">
          {land.zone}
        </div>
      </div>
      
      <div className="p-5 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <h3 className="font-black text-xl text-stone-800 leading-tight">Terrain à {land.zone}</h3>
          <div className="flex flex-col items-end">
             <span className="text-[10px] font-black text-stone-400 uppercase tracking-widest">Surface</span>
             <span className="text-sm font-black text-emerald-600">{land.area} {land.areaUnit}</span>
          </div>
        </div>
        
        <div className="mb-6">
          <div className="flex flex-col">
            <span className="text-4xl font-black text-stone-900 tracking-tighter">${land.monthlyPriceUSD} <span className="text-lg text-emerald-600">/ mois</span></span>
            <span className="text-xs text-stone-400 font-bold mt-1 italic">≈ {monthlyPaymentCDF} FC par mois</span>
          </div>
          
          <div className="mt-4 p-3 bg-emerald-50 rounded-xl border border-emerald-100/50">
            <div className="text-[9px] font-black text-emerald-800/40 uppercase tracking-[0.2em] mb-1">Détail du contrat</div>
            <div className="text-stone-600 font-bold text-xs">
              Prix total final après 36 mois : <span className="text-emerald-700 text-sm font-black">${totalPriceUSD.toLocaleString()}</span>
            </div>
          </div>
        </div>
        
        <p className="text-stone-500 text-xs mb-6 line-clamp-2 flex-grow">
          {land.description}
        </p>
        
        <button 
          onClick={() => onSelect(land)}
          className="w-full bg-stone-900 hover:bg-emerald-800 text-white font-black py-4 rounded-2xl transition-all shadow-lg flex items-center justify-center gap-3 active:scale-95 group/btn"
        >
          <i className="fa-solid fa-file-signature text-sm text-emerald-500 group-hover/btn:scale-125 transition-transform"></i>
          S'abonner & Réserver
        </button>
      </div>
    </div>
  );
};

export default LandCard;

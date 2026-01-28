
import React, { useState, useMemo, useEffect } from 'react';
import { MOCK_LANDS, USD_TO_CDF_RATE, KINSHASA_COMMUNES } from './constants';
import { LandDomain, GroundingLink } from './types';
import LandCard from './components/LandCard';
import MapComponent from './components/MapComponent';
import PurchaseModal from './components/PurchaseModal';
import StatisticsSection from './components/StatisticsSection';
import { getRealEstateAdvice, searchMalukuInfo } from './geminiService';

const App: React.FC = () => {
  const [selectedZone, setSelectedZone] = useState('Toutes les zones');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLand, setSelectedLand] = useState<LandDomain | null>(null);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'stats'>('grid');
  
  // AI Feature States
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [searchGrounding, setSearchGrounding] = useState<GroundingLink[]>([]);

  const filteredLands = useMemo(() => {
    return MOCK_LANDS.filter(land => {
      const matchesZone = selectedZone === 'Toutes les zones' || land.zone === selectedZone;
      const matchesSearch = land.location.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            land.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            land.zone.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesZone && matchesSearch;
    }).sort((a, b) => a.monthlyPriceUSD - b.monthlyPriceUSD);
  }, [selectedZone, searchTerm]);

  const handleAskAi = async () => {
    if (!aiQuery.trim()) return;
    setIsAiLoading(true);
    setAiResponse(null);
    setSearchGrounding([]);

    const promptContext = `Tu es l'expert de GADM (Gestion d'Achats de Domaines Mobile) à Kinshasa. 
                           Le modèle économique est un abonnement sur 36 mois. 
                           Zones couvertes: les 24 communes de Kinshasa.`;
    
    if (aiQuery.toLowerCase().includes('actualité') || aiQuery.toLowerCase().includes('nouvelles')) {
      const result = await searchMalukuInfo(aiQuery);
      setAiResponse(result.text);
      setSearchGrounding(result.grounding);
    } else {
      const response = await getRealEstateAdvice(`${promptContext} Réponds à: ${aiQuery}`);
      setAiResponse(response || "Erreur de réponse.");
    }
    setIsAiLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#fbfbfb]">
      {/* Premium Dark Header */}
      <header className="bg-stone-950 text-white sticky top-0 z-40 border-b border-emerald-500/20">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-emerald-600 rounded-3xl flex items-center justify-center p-2 shadow-[0_0_30px_rgba(16,185,129,0.3)] rotate-6 group hover:rotate-0 transition-transform duration-500">
               <i className="fa-solid fa-building-circle-check text-2xl group-hover:scale-110 transition-transform"></i>
            </div>
            <div>
              <h1 className="text-3xl font-black tracking-tighter leading-none italic uppercase">GADM</h1>
              <p className="text-[8px] uppercase font-black text-emerald-500 tracking-[0.4em] mt-2">Domaines Mobile • Kinshasa</p>
            </div>
          </div>
          
          <div className="flex-grow max-w-3xl mx-auto w-full">
            <div className="relative group">
              <i className="fa-solid fa-magnifying-glass-location absolute left-6 top-1/2 -translate-y-1/2 text-stone-500 group-focus-within:text-emerald-500 transition-colors text-lg"></i>
              <input 
                type="text" 
                placeholder="Quelle commune recherchez-vous ? (Ex: Gombe, Ngaliema, Nsele...)"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-stone-900/50 text-white placeholder-stone-600 pl-16 pr-6 py-5 rounded-[2rem] outline-none focus:bg-stone-900 border-2 border-transparent focus:border-emerald-500/50 transition-all font-bold shadow-inner text-sm"
              />
            </div>
          </div>

          <div className="hidden xl:flex items-center gap-5 text-xs font-black text-stone-400 bg-stone-900/50 px-6 py-4 rounded-[2rem] border border-stone-800">
             <div className="flex flex-col items-end">
               <span className="text-emerald-500 text-lg tracking-tighter">${USD_TO_CDF_RATE} FC</span>
               <span className="text-[7px] uppercase tracking-[0.2em] font-black opacity-50">Taux GADM du jour</span>
             </div>
             <div className="w-px h-10 bg-stone-800"></div>
             <div className="flex gap-4">
                <i className="fa-brands fa-cc-apple-pay text-xl opacity-30"></i>
                <i className="fa-solid fa-mobile-screen-button text-xl text-emerald-500"></i>
             </div>
          </div>
        </div>
      </header>

      <main className="flex-grow max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Sidebar: Filters & Map */}
        <div className="lg:col-span-3 space-y-12 order-2 lg:order-1">
          <section className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-stone-100">
            <h3 className="text-[10px] font-black text-stone-400 uppercase tracking-widest mb-8 flex items-center justify-between">
              Les 24 Communes
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            </h3>
            <div className="flex flex-col gap-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              <button
                onClick={() => setSelectedZone('Toutes les zones')}
                className={`text-left px-5 py-4 rounded-2xl text-[11px] font-black transition-all flex justify-between items-center ${
                  selectedZone === 'Toutes les zones' 
                  ? 'bg-stone-900 text-white shadow-xl' 
                  : 'text-stone-500 hover:bg-stone-50'
                }`}
              >
                TOUTE LA VILLE
              </button>
              {KINSHASA_COMMUNES.map((zone) => (
                <button
                  key={zone}
                  onClick={() => setSelectedZone(zone)}
                  className={`text-left px-5 py-4 rounded-2xl text-[11px] font-black transition-all flex justify-between items-center group ${
                    selectedZone === zone 
                    ? 'bg-emerald-600 text-white shadow-lg' 
                    : 'text-stone-500 hover:bg-stone-50 hover:text-stone-900'
                  }`}
                >
                  {zone.toUpperCase()}
                  <i className={`fa-solid fa-chevron-right text-[8px] transition-transform ${selectedZone === zone ? 'translate-x-0' : 'translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'}`}></i>
                </button>
              ))}
            </div>
          </section>

          <MapComponent 
            onZoneSelect={setSelectedZone} 
            selectedLandId={selectedLand?.id}
          />

          {/* AI Advisor Card */}
          <section className="bg-emerald-950 text-white p-10 rounded-[3rem] shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[100px] rounded-full"></div>
            <h3 className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-6 flex items-center gap-3">
              <i className="fa-solid fa-fingerprint"></i>
              GADM INTELLIGENCE
            </h3>
            <p className="text-xs text-emerald-100/60 mb-8 font-bold leading-relaxed">Expert en foncier à Kinshasa. Posez vos questions sur les titres fonciers ou le crédit 36 mois.</p>
            <div className="space-y-5">
              <textarea 
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                placeholder="Ex: Quel terrain pour $100/mois ?"
                className="w-full bg-emerald-900/50 border-2 border-emerald-800 rounded-[1.5rem] p-5 text-xs font-bold outline-none focus:border-emerald-500 focus:bg-emerald-900 transition-all h-32 resize-none placeholder-emerald-800 shadow-inner"
              ></textarea>
              <button 
                onClick={handleAskAi}
                disabled={isAiLoading || !aiQuery.trim()}
                className="w-full bg-white text-emerald-950 hover:bg-emerald-100 disabled:opacity-50 py-5 rounded-[1.5rem] text-[10px] font-black transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3 uppercase tracking-widest"
              >
                {isAiLoading ? <i className="fa-solid fa-circle-notch animate-spin text-lg"></i> : <i className="fa-solid fa-bolt-lightning text-emerald-600"></i>}
                Consulter l'Expert
              </button>
            </div>

            {aiResponse && (
              <div className="mt-10 p-6 bg-white/5 rounded-[1.5rem] border border-white/10 text-xs animate-in fade-in zoom-in-95 duration-500">
                <p className="text-emerald-50 leading-relaxed font-bold italic">"{aiResponse}"</p>
                
                {searchGrounding.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-white/10">
                    <p className="text-[9px] text-emerald-500 mb-4 uppercase font-black tracking-widest">Documentation officielle :</p>
                    <ul className="space-y-3">
                      {searchGrounding.map((link, idx) => (
                        <li key={idx}>
                          <a href={link.uri} target="_blank" rel="noopener noreferrer" className="text-white hover:text-emerald-400 transition-colors flex items-center gap-3 font-black">
                            <i className="fa-solid fa-link text-[10px]"></i> {link.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </section>
        </div>

        {/* Land Catalog & Stats */}
        <div className="lg:col-span-9 order-1 lg:order-2 space-y-12">
          <div className="bg-white p-10 rounded-[3rem] border border-stone-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-10">
            <div>
              <div className="flex items-center gap-4 mb-2">
                <span className="w-4 h-4 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_15px_rgba(16,185,129,0.5)]"></span>
                <h2 className="text-4xl font-black text-stone-900 tracking-tighter">
                  {selectedZone === 'Toutes les zones' ? 'Concessions Kinshasa' : `${selectedZone}`}
                </h2>
              </div>
              <p className="text-stone-400 text-sm font-bold flex items-center gap-3">
                <i className="fa-solid fa-map-pin text-emerald-500"></i>
                {filteredLands.length} Domaines en Vente à Tempérament (36 Mois)
              </p>
            </div>
            
            <div className="flex gap-3">
               <div className="bg-stone-50 p-2 rounded-2xl flex gap-1 border border-stone-100">
                  <button 
                    onClick={() => setViewMode('grid')}
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${viewMode === 'grid' ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-300 hover:bg-stone-200/50'}`}
                  >
                    <i className="fa-solid fa-table-cells-large"></i>
                  </button>
                  <button 
                    onClick={() => setViewMode('stats')}
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${viewMode === 'stats' ? 'bg-white text-emerald-600 shadow-sm' : 'text-stone-300 hover:bg-stone-200/50'}`}
                  >
                    <i className="fa-solid fa-chart-pie"></i>
                  </button>
               </div>
            </div>
          </div>

          {viewMode === 'stats' ? (
             <StatisticsSection lands={MOCK_LANDS} />
          ) : (
            filteredLands.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
                {filteredLands.map((land) => (
                  <LandCard 
                    key={land.id} 
                    land={land} 
                    onSelect={(l) => {
                      setSelectedLand(l);
                      setShowPurchaseModal(true);
                    }}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-[4rem] p-32 text-center border-4 border-dashed border-stone-50 shadow-inner">
                <div className="w-32 h-32 bg-stone-50 text-stone-200 rounded-full flex items-center justify-center mx-auto mb-10 text-5xl shadow-inner">
                  <i className="fa-solid fa-mountain-city"></i>
                </div>
                <h3 className="text-3xl font-black text-stone-900 tracking-tighter">Pas de stock à {selectedZone}</h3>
                <p className="text-stone-400 mt-4 font-bold max-w-sm mx-auto leading-relaxed">Nous actualisons notre inventaire de domaines pour cette commune chaque semaine.</p>
                <button 
                  onClick={() => {setSelectedZone('Toutes les zones'); setSearchTerm('');}}
                  className="mt-12 bg-stone-900 text-white font-black px-12 py-5 rounded-[2rem] hover:bg-emerald-600 transition-all text-xs uppercase tracking-widest shadow-xl active:scale-95"
                >
                  Explorer Toute la Ville
                </button>
              </div>
            )
          )}
        </div>
      </main>

      {/* Modern High-End Footer */}
      <footer className="bg-white border-t border-stone-100 pt-32 pb-16 px-10 mt-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-stone-950 to-emerald-500"></div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-20 mb-32">
          <div className="space-y-10">
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 bg-stone-900 rounded-2xl flex items-center justify-center text-white font-black text-xl italic shadow-xl">G</div>
              <h4 className="font-black text-3xl text-stone-950 tracking-tighter uppercase italic">GADM</h4>
            </div>
            <p className="text-stone-500 text-sm font-bold leading-relaxed opacity-70">
              La première plateforme de Kinshasa dédiée à la vente à tempérament sécurisée par Mobile Money. Accédez à la propriété en toute simplicité.
            </p>
            <div className="flex gap-5">
              <a href="#" className="w-12 h-12 rounded-2xl bg-stone-50 flex items-center justify-center text-stone-900 hover:bg-emerald-600 hover:text-white transition-all shadow-sm"><i className="fa-brands fa-whatsapp-large text-lg"></i></a>
              <a href="#" className="w-12 h-12 rounded-2xl bg-stone-50 flex items-center justify-center text-stone-900 hover:bg-emerald-600 hover:text-white transition-all shadow-sm"><i className="fa-brands fa-x-twitter text-lg"></i></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-black text-[10px] text-stone-400 uppercase tracking-[0.3em] mb-10">L'Engagement GADM</h4>
            <ul className="text-xs text-stone-950 font-black space-y-6">
              <li><a href="#" className="hover:text-emerald-600 transition-colors flex items-center gap-4 group"><span className="w-2 h-2 bg-emerald-500 rounded-full group-hover:scale-150 transition-transform"></span> CREDIT 36 MOIS</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors flex items-center gap-4 group"><span className="w-2 h-2 bg-emerald-500 rounded-full group-hover:scale-150 transition-transform"></span> TITRES FONCIERS VALIDES</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors flex items-center gap-4 group"><span className="w-2 h-2 bg-emerald-500 rounded-full group-hover:scale-150 transition-transform"></span> 24 COMMUNES COUVERTES</a></li>
              <li><a href="#" className="hover:text-emerald-600 transition-colors flex items-center gap-4 group"><span className="w-2 h-2 bg-emerald-500 rounded-full group-hover:scale-150 transition-transform"></span> PAIEMENT SMS RECURRENT</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black text-[10px] text-stone-400 uppercase tracking-[0.3em] mb-10">Zones de Prestige</h4>
            <div className="grid grid-cols-2 gap-3">
              {['Gombe', 'Ngaliema', 'Limete', 'Bandal', 'Binza', 'Nsele'].map(s => (
                <span key={s} className="bg-stone-50 border border-stone-100 px-4 py-3 rounded-xl text-[10px] font-black text-stone-600 uppercase text-center hover:bg-stone-900 hover:text-white transition-all cursor-default shadow-sm">{s}</span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-black text-[10px] text-stone-400 uppercase tracking-[0.3em] mb-10">Assistance Client</h4>
            <div className="flex flex-col gap-6 text-sm font-black text-stone-950">
               <a href="tel:+24381000000" className="flex items-center gap-5 bg-stone-50 p-6 rounded-[1.5rem] border border-stone-100 hover:border-emerald-300 transition-all shadow-sm group">
                 <i className="fa-solid fa-headset text-2xl text-emerald-600 group-hover:rotate-12 transition-transform"></i>
                 <div className="flex flex-col">
                    <span className="text-[10px] text-stone-400 uppercase font-black">Appel Gratuit</span>
                    +243 81 000 000
                 </div>
               </a>
               <p className="text-[10px] text-stone-400 font-bold uppercase tracking-widest text-center px-4">
                 Siège Social: Blvd du 30 Juin, Kinshasa/Gombe
               </p>
            </div>
          </div>
        </div>
        
        <div className="pt-16 border-t border-stone-100 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-4">
             <img src="https://flagcdn.com/cd.svg" className="w-8 rounded shadow-sm" alt="DRC" />
             <p className="text-[9px] text-stone-400 font-black uppercase tracking-[0.3em]">
               &copy; {new Date().getFullYear()} GADM • Vente à Tempérament Kinshasa
             </p>
          </div>
          <div className="flex items-center gap-12 grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/M-Pesa_logo.png" className="h-5" alt="M-Pesa" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/a/a2/Orange_logo.svg" className="h-5" alt="Orange Money" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/Airtel_logo.png" className="h-5" alt="Airtel Money" />
          </div>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f8fafc;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #10b981;
        }
      ` }} />

      {/* Purchase Modal */}
      {showPurchaseModal && selectedLand && (
        <PurchaseModal 
          land={selectedLand} 
          onClose={() => {setShowPurchaseModal(false); setSelectedLand(null);}}
          onSuccess={() => {setShowPurchaseModal(false); setSelectedLand(null);}}
        />
      )}
    </div>
  );
};

export default App;


import React, { useState } from 'react';
import { LandDomain, PaymentOperator } from '../types';
import { USD_TO_CDF_RATE, CREDIT_MONTHS, KINSHASA_COMMUNES } from '../constants';

interface PurchaseModalProps {
  land: LandDomain;
  onClose: () => void;
  onSuccess: () => void;
}

const PurchaseModal: React.FC<PurchaseModalProps> = ({ land, onClose, onSuccess }) => {
  const [step, setStep] = useState<'form' | 'otp' | 'processing' | 'success'>('form');
  const [name, setName] = useState('');
  const [residenceCommune, setResidenceCommune] = useState('');
  const [phone, setPhone] = useState('');
  const [operator, setOperator] = useState<PaymentOperator>('M-Pesa');
  const [otp, setOtp] = useState('');

  const handleStartPurchase = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('otp');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('processing');
    setTimeout(() => {
      setStep('success');
    }, 2500);
  };

  const monthlyPaymentCDF = (land.monthlyPriceUSD * USD_TO_CDF_RATE).toLocaleString();
  const totalPriceUSD = land.monthlyPriceUSD * CREDIT_MONTHS;

  if (step === 'success') {
    return (
      <div className="fixed inset-0 bg-stone-900/90 backdrop-blur-xl flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-[3rem] p-10 max-w-md w-full text-center shadow-2xl animate-in fade-in zoom-in-95 duration-500">
          <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8 text-5xl shadow-inner">
            <i className="fa-solid fa-check-double"></i>
          </div>
          <h2 className="text-3xl font-black text-stone-900 mb-4 tracking-tighter">Engagement Réussi !</h2>
          <div className="space-y-4 text-stone-600 text-sm font-medium mb-8 leading-relaxed">
            <p>Félicitations <strong>{name}</strong> de la commune de <strong>{residenceCommune}</strong>.</p>
            <p>Votre abonnement pour le domaine <strong>{land.code}</strong> est activé.</p>
            <div className="bg-stone-50 p-4 rounded-2xl border border-stone-100">
              <p className="text-xs text-stone-400 uppercase font-black tracking-widest mb-1">Résumé</p>
              <p className="text-lg font-black text-emerald-700">${land.monthlyPriceUSD} / mois x 36</p>
              <p className="text-[10px] text-stone-400">Total : ${totalPriceUSD.toLocaleString()}</p>
            </div>
            <p className="italic text-xs">Un SMS de confirmation a été envoyé au +243 {phone}. Votre solde restant est de ${totalPriceUSD - land.monthlyPriceUSD}.</p>
          </div>
          <button 
            onClick={onSuccess}
            className="w-full bg-stone-900 hover:bg-emerald-800 text-white font-black py-5 rounded-[2rem] transition-all shadow-xl active:scale-95 uppercase tracking-widest text-xs"
          >
            Terminer la session
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-stone-950/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-[2.5rem] w-full max-w-lg shadow-2xl relative overflow-hidden">
        {/* Banner */}
        <div className="bg-stone-900 text-white px-8 py-8 flex items-center justify-between border-b border-emerald-500/30">
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 rounded-2xl bg-emerald-600 flex items-center justify-center text-xl font-black">
               <i className="fa-solid fa-map-location-dot"></i>
             </div>
             <div>
                <h2 className="text-xl font-black tracking-tighter">Terrain à {land.zone}</h2>
                <p className="text-emerald-500 text-[10px] font-black uppercase tracking-[0.2em]">Kinshasa • RDC</p>
             </div>
          </div>
          <button onClick={onClose} className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors">
            <i className="fa-solid fa-xmark text-lg"></i>
          </button>
        </div>

        <div className="p-8">
          {step === 'form' && (
            <form onSubmit={handleStartPurchase} className="space-y-6">
              <div className="bg-emerald-50/50 p-5 rounded-3xl border border-emerald-100 text-center mb-6">
                <p className="text-[10px] font-black text-emerald-800/50 uppercase tracking-widest mb-1">Offre d'Abonnement (36 Mois)</p>
                <div className="text-3xl font-black text-stone-900 tracking-tighter">${land.monthlyPriceUSD} <span className="text-sm font-bold text-emerald-600">/ mois</span></div>
                <div className="text-[10px] text-stone-400 font-bold mt-1 tracking-tight">Soit {monthlyPaymentCDF} FC par échéance</div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2 px-1">Identité</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Nom & Post-nom"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-5 py-4 bg-stone-50 rounded-2xl border-2 border-transparent focus:border-emerald-500 focus:bg-white outline-none transition-all font-bold text-stone-800 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2 px-1">Résidence Actuelle</label>
                    <select 
                      required
                      value={residenceCommune}
                      onChange={(e) => setResidenceCommune(e.target.value)}
                      className="w-full px-5 py-4 bg-stone-50 rounded-2xl border-2 border-transparent focus:border-emerald-500 focus:bg-white outline-none transition-all font-bold text-stone-800 text-sm appearance-none"
                    >
                      <option value="">Sélectionner Commune</option>
                      {KINSHASA_COMMUNES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-stone-400 uppercase tracking-widest mb-2 px-1">Mobile Money (RDC)</label>
                  <div className="flex gap-2">
                    <span className="flex items-center px-5 bg-stone-900 text-emerald-500 rounded-2xl font-black text-xs">+243</span>
                    <input 
                      type="tel" 
                      required
                      placeholder="81 000 0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="flex-grow px-5 py-4 bg-stone-50 rounded-2xl border-2 border-transparent focus:border-emerald-500 focus:bg-white outline-none transition-all font-bold text-stone-800 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {(['M-Pesa', 'Orange Money', 'Airtel Money'] as PaymentOperator[]).map((op) => (
                    <button
                      key={op}
                      type="button"
                      onClick={() => setOperator(op)}
                      className={`py-4 rounded-2xl border-2 font-black transition-all text-[9px] uppercase tracking-tighter ${
                        operator === op 
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-900 shadow-sm' 
                        : 'border-stone-50 bg-stone-50 text-stone-400 hover:border-stone-100'
                      }`}
                    >
                      {op}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <button 
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-5 rounded-[2rem] shadow-xl transition-all flex items-center justify-center gap-3 uppercase tracking-[0.2em] text-[10px]"
                >
                  Confirmer mon Engagement
                </button>
              </div>
              <p className="text-[9px] text-center text-stone-400 font-bold px-6 leading-relaxed">
                En validant, vous activez un prélèvement mensuel automatique sur votre compte {operator} pour les 36 prochains mois.
              </p>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={handleVerifyOtp} className="space-y-8 text-center py-6">
              <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <i className="fa-solid fa-shield-halved text-3xl"></i>
              </div>
              <div>
                <h3 className="text-2xl font-black text-stone-900 tracking-tighter">Validation Sécurisée</h3>
                <p className="text-stone-400 text-xs font-bold mt-2">Nous avons envoyé un code au <span className="text-emerald-600">+243 {phone}</span></p>
              </div>
              
              <input 
                type="text" 
                maxLength={6}
                required
                placeholder="• • • • • •"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="text-center text-4xl tracking-[0.4em] font-black w-full px-6 py-6 rounded-[2rem] bg-stone-50 border-2 border-transparent focus:border-emerald-500 outline-none transition-all placeholder:text-stone-200"
              />

              <button 
                type="submit"
                className="w-full bg-stone-900 hover:bg-emerald-800 text-white font-black py-5 rounded-[2rem] shadow-xl transition-all uppercase tracking-widest text-xs"
              >
                Vérifier & Engager
              </button>
              
              <button 
                type="button"
                onClick={() => setStep('form')}
                className="text-stone-400 hover:text-emerald-700 text-[10px] font-black uppercase tracking-widest"
              >
                Corriger mes données
              </button>
            </form>
          )}

          {step === 'processing' && (
            <div className="py-20 text-center space-y-8">
              <div className="relative inline-block">
                <div className="w-24 h-24 border-8 border-emerald-100 rounded-full"></div>
                <div className="w-24 h-24 border-8 border-emerald-600 border-t-transparent rounded-full animate-spin absolute inset-0 shadow-lg"></div>
              </div>
              <div>
                <h3 className="text-2xl font-black text-stone-900 tracking-tighter">Passerelle {operator}</h3>
                <p className="text-stone-400 text-xs font-bold mt-2 animate-pulse">Configuration de l'abonnement récurrent en cours...</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PurchaseModal;

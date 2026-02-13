
import React, { useRef, useState } from 'react';
import { Camera, Save, Phone, User, Shield, Download, Upload, Trash2, Globe, Box, Info, ChevronRight, Github, ExternalLink, ListChecks, AlertCircle, RefreshCw } from 'lucide-react';
import { BusinessConfig } from '../types';

interface SettingsProps {
  config: BusinessConfig;
  setConfig: React.Dispatch<React.SetStateAction<BusinessConfig>>;
}

const Settings: React.FC<SettingsProps> = ({ config, setConfig }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showAPKGuide, setShowAPKGuide] = useState(false);

  const handleChange = (field: keyof BusinessConfig, value: string) => {
    setConfig({ ...config, [field]: value });
  };

  const exportData = () => {
    const data = localStorage.getItem('magic_grafik_data_v1');
    if (!data) return alert("Aucune donnée à sauvegarder.");
    
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `backup_magic_grafik_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const importData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = event.target?.result as string;
        JSON.parse(json);
        localStorage.setItem('magic_grafik_data_v1', json);
        alert("Données restaurées ! L'application va se recharger.");
        window.location.reload();
      } catch (err) {
        alert("Fichier invalide.");
      }
    };
    reader.readAsText(file);
  };

  const clearAllData = () => {
    if (confirm("Supprimer TOUTES les données ? Cette action est irréversible.")) {
      localStorage.removeItem('magic_grafik_data_v1');
      window.location.reload();
    }
  };

  return (
    <div className="space-y-8 pb-24">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Réglages Business</h2>
        <div className="p-2 gold-bg rounded-full text-black shadow-lg">
          <Shield size={20} />
        </div>
      </div>

      {/* APK CONVERSION GUIDE - SPECIAL GITHUB PAGES */}
      <div className="relative group overflow-hidden rounded-3xl">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-blue-600/20"></div>
        <div className="relative glass p-6 border border-white/10">
          <button 
            onClick={() => setShowAPKGuide(!showAPKGuide)}
            className="w-full flex items-center justify-between"
          >
            <div className="flex items-center gap-3 text-left">
              <div className="p-2 bg-black rounded-xl text-white border border-white/10">
                <Github size={20} />
              </div>
              <div>
                <h4 className="text-sm font-black uppercase tracking-tight">Générer mon APK</h4>
                <p className="text-[10px] text-green-400 font-bold uppercase tracking-widest">Guide GitHub Pages</p>
              </div>
            </div>
            <ChevronRight className={`transition-transform ${showAPKGuide ? 'rotate-90' : ''}`} />
          </button>
          
          {showAPKGuide && (
            <div className="mt-6 space-y-6 animate-in fade-in slide-in-from-top-2 duration-300">
              {/* IMPORTANT SYNC ALERT */}
              <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-2xl flex gap-3 items-start">
                <AlertCircle size={20} className="text-amber-500 shrink-0" />
                <div className="space-y-1">
                  <p className="text-[10px] font-black uppercase text-amber-500">Action requise !</p>
                  <p className="text-[11px] text-amber-200/80 leading-tight">
                    Si vous modifiez le code, vous devez faire un <strong>Commit & Push</strong> sur GitHub. PWABuilder ne verra les changements que 2 à 3 minutes après votre push.
                  </p>
                </div>
              </div>

              {/* GitHub Help Section */}
              <div className="space-y-3 bg-black/30 p-4 rounded-2xl border border-white/5">
                <div className="flex items-center gap-2 mb-2">
                  <ListChecks size={16} className="text-blue-400" />
                  <p className="text-[10px] font-black uppercase text-blue-400 tracking-widest">Où trouver mon URL GitHub ?</p>
                </div>
                <ol className="space-y-2 text-[11px] text-gray-300">
                  <li className="flex gap-2">
                    <span className="text-blue-400 font-bold">1.</span>
                    <span>Allez dans votre <strong>Repository</strong> sur GitHub.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-400 font-bold">2.</span>
                    <span>Cliquez sur l'onglet <strong>Settings</strong> (en haut).</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-400 font-bold">3.</span>
                    <span>Menu de gauche : cliquez sur <strong>Pages</strong>.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-400 font-bold">4.</span>
                    <span>Copiez le lien sous <strong>"Your site is live at..."</strong>.</span>
                  </li>
                </ol>
              </div>

              <div className="space-y-3">
                <div className="flex gap-3 items-center">
                  <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[10px] font-bold shrink-0">5</div>
                  <p className="text-[11px] text-gray-300">Collez cette URL sur <a href="https://www.pwabuilder.com" target="_blank" className="text-blue-400 underline font-bold">PWABuilder.com</a>.</p>
                </div>
                <div className="flex gap-3 items-center">
                  <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[10px] font-bold shrink-0">6</div>
                  <p className="text-[11px] text-gray-300">Générez le package **Android** et téléchargez l'APK.</p>
                </div>
              </div>

              <div className="p-3 bg-blue-500/10 rounded-xl flex gap-3 items-start border border-blue-500/20">
                <RefreshCw size={16} className="text-blue-400 shrink-0 mt-0.5" />
                <p className="text-[9px] text-blue-200 leading-relaxed font-medium">
                  <strong>Magie du PWA :</strong> Une fois l'APK installé sur votre téléphone, il se mettra à jour tout seul dès que vous pousserez du nouveau code sur GitHub.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col items-center gap-4 py-4">
        <div className="relative">
          <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-[#D4AF37] shadow-2xl">
            <img src={config.profileImage} alt="Profile" className="w-full h-full object-cover" />
          </div>
          <button className="absolute bottom-0 right-0 p-2 bg-[#D4AF37] text-black rounded-full shadow-lg border-2 border-black">
            <Camera size={16}/>
          </button>
        </div>
        <div className="text-center">
          <h3 className="text-xl font-black uppercase tracking-tight">{config.ownerName}</h3>
          <p className="text-xs text-gray-500 font-black uppercase tracking-widest">CEO {config.businessName}</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Backup Section */}
        <div className="glass rounded-3xl p-6 border border-white/5 space-y-4">
          <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
            <Save size={14} className="gold-text"/> Données & Sécurité
          </h4>
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={exportData}
              className="flex flex-col items-center gap-2 p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all"
            >
              <Download size={20} className="gold-text" />
              <span className="text-[9px] font-black uppercase">Sauvegarder</span>
            </button>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="flex flex-col items-center gap-2 p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all"
            >
              <Upload size={20} className="gold-text" />
              <span className="text-[9px] font-black uppercase">Restaurer</span>
            </button>
            <input type="file" ref={fileInputRef} className="hidden" accept=".json" onChange={importData} />
          </div>
        </div>

        {/* Business Info */}
        <div className="glass rounded-3xl p-6 border border-white/5 space-y-4">
          <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
            <Globe size={14} className="gold-text"/> Identité Visuelle
          </h4>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] text-gray-500 font-bold uppercase ml-2">Nom du Studio</label>
              <input 
                type="text" value={config.businessName} 
                onChange={e => handleChange('businessName', e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:ring-1 ring-[#D4AF37] outline-none font-bold"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] text-gray-500 font-bold uppercase ml-2">MonCash (Nom)</label>
              <input 
                type="text" value={config.monCashName} 
                onChange={e => handleChange('monCashName', e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:ring-1 ring-[#D4AF37] outline-none font-bold"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] text-gray-500 font-bold uppercase ml-2">MonCash (Numéro)</label>
              <div className="relative">
                <Phone size={18} className="absolute left-4 top-4 text-gray-500"/>
                <input 
                  type="text" value={config.monCashNumber} 
                  onChange={e => handleChange('monCashNumber', e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 pl-12 focus:ring-1 ring-[#D4AF37] outline-none font-bold"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 pb-12 flex flex-col items-center gap-4">
          <button 
            onClick={clearAllData}
            className="text-red-500/40 hover:text-red-500 text-[9px] font-black uppercase tracking-widest transition-colors flex items-center gap-2"
          >
            <Trash2 size={12} /> Réinitialiser le système
          </button>
          <div className="text-center space-y-1">
            <p className="text-gray-600 text-[10px] font-black uppercase tracking-[0.2em]">Magic Engine v1.0</p>
            <p className="text-gray-800 text-[8px] font-bold uppercase italic">Propulsé par GitHub Pages</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;

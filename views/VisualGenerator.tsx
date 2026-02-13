
import React, { useState, useRef } from 'react';
import { Download, Smartphone, Sparkles, User, Upload, X, Image as ImageIcon, Check } from 'lucide-react';
import { Service, PortfolioItem, BusinessConfig } from '../types';
import html2canvas from 'html2canvas';

interface VisualGeneratorProps {
  services: Service[];
  portfolio: PortfolioItem[];
  config: BusinessConfig;
}

const LOCAL_SLOGANS = [
  "Le design qui propulse votre image.",
  "L'excellence visuelle à votre portée.",
  "Transformez votre vision en réalité.",
  "La magie du graphisme professionnel.",
  "Votre succès commence par un logo.",
  "L'art de communiquer par l'image.",
  "Un design unique pour un projet unique.",
  "Innovez. Créez. Brillez.",
  "Magic Grafik : Créateur d'impact."
];

const VisualGenerator: React.FC<VisualGeneratorProps> = ({ services, portfolio, config }) => {
  const [selectedService, setSelectedService] = useState<Service | null>(services[0] || null);
  const [clientName, setClientName] = useState('');
  const [slogan, setSlogan] = useState(LOCAL_SLOGANS[0]);
  const [isDownloading, setIsDownloading] = useState(false);
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const previewRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const toggleImage = (url: string) => {
    if (selectedImages.includes(url)) {
      setSelectedImages(selectedImages.filter(i => i !== url));
    } else {
      if (selectedImages.length < 2) setSelectedImages([...selectedImages, url]);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        if (selectedImages.length < 2) {
          setSelectedImages(prev => [...prev, base64String]);
        } else {
          alert("Maximum 2 images pour le visuel.");
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const cycleSlogan = () => {
    const currentIndex = LOCAL_SLOGANS.indexOf(slogan);
    const nextIndex = (currentIndex + 1) % LOCAL_SLOGANS.length;
    setSlogan(LOCAL_SLOGANS[nextIndex]);
  };

  const handleDownload = async () => {
    if (!previewRef.current) return;
    setIsDownloading(true);
    
    // Petite pause pour s'assurer que le DOM est stable
    await new Promise(r => setTimeout(r, 100));

    try {
      const canvas = await html2canvas(previewRef.current, {
        useCORS: true,
        backgroundColor: '#050505',
        scale: 3, // Qualité ultra-haute pour impression/partage
        logging: false,
        allowTaint: true,
      });
      
      const image = canvas.toDataURL('image/png', 1.0);
      const link = document.createElement('a');
      link.href = image;
      link.download = `Magic_Ticket_${clientName || 'Client'}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error("Erreur téléchargement:", err);
      alert("Erreur technique. Une capture d'écran est conseillée pour ce modèle de téléphone.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-12">
      <div className="space-y-6">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          Magic Visuel <Sparkles size={20} className="gold-text" />
        </h2>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Service</label>
            <select 
              className="w-full bg-white/5 border border-white/10 rounded-xl p-4 focus:ring-1 ring-[#D4AF37] outline-none text-sm"
              onChange={e => setSelectedService(services.find(s => s.id === e.target.value) || null)}
            >
              {services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Accroche Marketing</label>
            <div className="flex gap-2">
              <input 
                type="text" 
                className="flex-1 bg-white/5 border border-white/10 rounded-xl p-4 focus:ring-1 ring-[#D4AF37] outline-none text-sm"
                value={slogan}
                onChange={e => setSlogan(e.target.value)}
              />
              <button 
                onClick={cycleSlogan}
                className="px-4 gold-bg text-black rounded-xl hover:opacity-80 transition-opacity"
                title="Slogan Suivant"
              >
                <Sparkles size={20} />
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Images (Max 2)</label>
            <div className="grid grid-cols-2 gap-2">
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="flex flex-col items-center justify-center gap-2 p-4 glass rounded-xl border-dashed border-white/20 hover:border-[#D4AF37]/50 transition-colors"
              >
                <Upload size={20} className="gold-text" />
                <span className="text-[10px] font-bold uppercase">Importer</span>
              </button>
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={handleFileUpload}
              />
              <div className="glass rounded-xl p-2 flex items-center justify-center">
                {selectedImages.length > 0 ? (
                  <div className="flex gap-1 overflow-x-auto w-full">
                    {selectedImages.map((img, idx) => (
                      <div key={idx} className="relative min-w-[50px] aspect-square rounded-lg overflow-hidden border border-white/10 group">
                        <img src={img} className="w-full h-full object-cover" />
                        <button 
                          onClick={() => toggleImage(img)}
                          className="absolute inset-0 flex items-center justify-center bg-red-500/80 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X size={14} className="text-white" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <span className="text-[8px] uppercase font-bold text-gray-500">Vide</span>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Portfolio Magic</label>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {portfolio.map(item => (
                <div 
                  key={item.id} 
                  onClick={() => toggleImage(item.imageUrl)}
                  className={`min-w-[70px] h-[70px] rounded-xl overflow-hidden cursor-pointer border-2 transition-all relative ${
                    selectedImages.includes(item.imageUrl) ? 'border-[#D4AF37] scale-95 shadow-lg' : 'border-transparent opacity-50'
                  }`}
                >
                  <img src={item.imageUrl} alt="Example" className="w-full h-full object-cover" />
                  {selectedImages.includes(item.imageUrl) && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <Check size={20} className="text-[#D4AF37]" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Nom du Client</label>
            <div className="relative">
              <User className="absolute left-4 top-4 text-gray-500" size={18} />
              <input 
                type="text" 
                placeholder="Ex: Valdy Exantus"
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 pl-12 focus:ring-1 ring-[#D4AF37] outline-none"
                value={clientName}
                onChange={e => setClientName(e.target.value)}
              />
            </div>
          </div>
        </div>

        <button 
          onClick={handleDownload} 
          disabled={isDownloading}
          className="w-full gold-bg text-black font-black p-5 rounded-3xl flex items-center justify-center gap-3 shadow-xl hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
        >
          {isDownloading ? "GÉNÉRATION..." : "TÉLÉCHARGER LE VISUEL PNG"}
        </button>
      </div>

      <div className="flex justify-center items-start">
        {/* Le conteneur à capturer */}
        <div 
          ref={previewRef} 
          className="w-[340px] h-[600px] bg-[#050505] border-[6px] border-[#D4AF37] rounded-[50px] shadow-2xl overflow-hidden relative flex flex-col p-8"
        >
          <div className="text-center mb-6">
            <h1 className="text-2xl font-black gold-text tracking-tighter leading-none uppercase">{config.businessName}</h1>
            <p className="text-[9px] text-gray-500 uppercase tracking-[0.2em] mt-2 font-bold italic">Visual Excellence Studio</p>
          </div>

          <div className="flex-1 space-y-6">
            <div className="border-l-4 border-[#D4AF37] pl-4 py-1">
              <p className="text-[9px] text-gray-500 uppercase font-black tracking-widest mb-1">PROPOSITION COMMERCIALE</p>
              <h3 className="text-2xl font-black leading-tight tracking-tight uppercase">{selectedService?.name}</h3>
              <p className="text-[11px] gold-text font-bold mt-2 leading-relaxed italic">"{slogan}"</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/5 p-4 rounded-2xl border border-white/5 text-center">
                <p className="text-[8px] text-gray-500 font-black mb-1 tracking-widest">MONTANT</p>
                <p className="text-xl font-black gold-text">{selectedService?.price} <span className="text-[10px]">HTG</span></p>
              </div>
              <div className="bg-white/5 p-4 rounded-2xl border border-white/5 text-center">
                <p className="text-[8px] text-gray-500 font-black mb-1 tracking-widest">DÉLAI</p>
                <p className="text-sm font-black uppercase">{selectedService?.deliveryTime}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {selectedImages.length > 0 ? selectedImages.map((img, idx) => (
                <div key={idx} className="aspect-square rounded-2xl overflow-hidden border border-[#D4AF37]/20">
                  <img src={img} className="w-full h-full object-cover" />
                </div>
              )) : (
                <div className="col-span-2 aspect-[16/9] rounded-2xl border border-dashed border-white/10 flex items-center justify-center">
                  <p className="text-[10px] text-gray-600 font-bold uppercase">Aucune image sélectionnée</p>
                </div>
              )}
            </div>

            {clientName && (
              <div className="bg-gradient-to-r from-[#D4AF37]/10 to-transparent p-4 rounded-2xl border-l-2 border-[#D4AF37]">
                <p className="text-[8px] text-gray-400 font-bold mb-1 tracking-widest">PRÉPARÉ POUR :</p>
                <p className="text-lg font-black uppercase tracking-tight">{clientName}</p>
              </div>
            )}
          </div>

          <div className="mt-auto pt-6">
            <div className="bg-[#D4AF37] text-black p-4 rounded-[20px] shadow-lg">
              <p className="text-[9px] font-black uppercase tracking-tighter mb-2 text-black/60 text-center">Transfert MonCash Obligatoire</p>
              <div className="flex justify-between items-center px-1">
                <span className="text-xl font-black tracking-tighter">{config.monCashNumber}</span>
                <span className="text-[10px] font-black uppercase opacity-90">{config.monCashName}</span>
              </div>
            </div>
            <div className="mt-4 flex justify-between items-center px-2">
              <span className="text-[8px] text-gray-600 font-black uppercase tracking-widest italic">Magic Engine v1</span>
              <span className="text-[8px] text-gray-600 font-black uppercase tracking-widest italic">{new Date().toLocaleDateString('fr-FR')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisualGenerator;

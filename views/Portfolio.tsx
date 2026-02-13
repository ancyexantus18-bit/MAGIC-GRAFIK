
import React, { useState } from 'react';
import { Plus, Image as ImageIcon, Trash2, Filter } from 'lucide-react';
import { PortfolioItem } from '../types';

interface PortfolioProps {
  portfolio: PortfolioItem[];
  setPortfolio: React.Dispatch<React.SetStateAction<PortfolioItem[]>>;
}

const Portfolio: React.FC<PortfolioProps> = ({ portfolio, setPortfolio }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newItem, setNewItem] = useState({ imageUrl: '', category: 'Logo', title: '' });
  const [filter, setFilter] = useState('All');

  const categories = ['Logo', 'Flyer', 'Portrait', 'Business Card', 'Photo'];

  const handleAdd = () => {
    if (!newItem.imageUrl) return;
    const item: PortfolioItem = {
      id: Math.random().toString(36).substr(2, 9),
      imageUrl: newItem.imageUrl,
      category: newItem.category,
      title: newItem.title
    };
    setPortfolio([...portfolio, item]);
    setNewItem({ imageUrl: '', category: 'Logo', title: '' });
    setIsAdding(false);
  };

  const removeItem = (id: string) => {
    setPortfolio(portfolio.filter(p => p.id !== id));
  };

  const filteredPortfolio = filter === 'All' ? portfolio : portfolio.filter(p => p.category === filter);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Portfolio</h2>
        <button onClick={() => setIsAdding(true)} className="gold-bg text-black p-2 rounded-full"><Plus size={24}/></button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        <button onClick={() => setFilter('All')} className={`px-4 py-2 rounded-xl text-xs font-bold ${filter === 'All' ? 'gold-bg text-black' : 'glass text-gray-400'}`}>Tous</button>
        {categories.map(c => (
          <button key={c} onClick={() => setFilter(c)} className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap ${filter === c ? 'gold-bg text-black' : 'glass text-gray-400'}`}>{c}</button>
        ))}
      </div>

      {isAdding && (
        <div className="glass rounded-2xl p-6 space-y-4 border gold-border/30">
          <input 
            type="text" 
            placeholder="URL de l'image (Ex: https://...)" 
            className="w-full bg-black/50 border border-white/10 rounded-xl p-3"
            value={newItem.imageUrl}
            onChange={e => setNewItem({...newItem, imageUrl: e.target.value})}
          />
          <input 
            type="text" 
            placeholder="Titre du projet" 
            className="w-full bg-black/50 border border-white/10 rounded-xl p-3"
            value={newItem.title}
            onChange={e => setNewItem({...newItem, title: e.target.value})}
          />
          <select 
            className="w-full bg-black/50 border border-white/10 rounded-xl p-3"
            value={newItem.category}
            onChange={e => setNewItem({...newItem, category: e.target.value})}
          >
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <div className="flex gap-2">
            <button onClick={handleAdd} className="flex-1 gold-bg text-black font-bold p-3 rounded-xl">Ajouter</button>
            <button onClick={() => setIsAdding(false)} className="px-6 border border-white/10 rounded-xl">Annuler</button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {filteredPortfolio.length === 0 ? (
          <div className="col-span-full py-12 text-center text-gray-500 italic">Votre portfolio est vide. Ajoutez vos chefs-d'œuvre !</div>
        ) : filteredPortfolio.map(item => (
          <div key={item.id} className="group relative aspect-square rounded-2xl overflow-hidden border border-white/10 glass">
            <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
              <p className="text-[10px] gold-text font-black uppercase tracking-widest">{item.category}</p>
              <h5 className="font-bold text-sm truncate">{item.title}</h5>
              <button onClick={() => removeItem(item.id)} className="absolute top-2 right-2 p-2 bg-red-500/20 text-red-500 rounded-lg"><Trash2 size={16}/></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;

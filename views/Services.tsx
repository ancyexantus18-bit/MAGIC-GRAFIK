
import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Clock, DollarSign } from 'lucide-react';
import { Service } from '../types';

interface ServicesProps {
  services: Service[];
  setServices: React.Dispatch<React.SetStateAction<Service[]>>;
}

const Services: React.FC<ServicesProps> = ({ services, setServices }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState<Partial<Service>>({
    name: '',
    price: 0,
    deliveryTime: '',
    description: '',
    category: 'Branding'
  });

  const handleSave = () => {
    if (!formData.name || !formData.price) return;

    if (editingId) {
      setServices(prev => prev.map(s => s.id === editingId ? { ...s, ...formData } as Service : s));
    } else {
      const newService: Service = {
        id: Math.random().toString(36).substr(2, 9),
        name: formData.name || '',
        price: Number(formData.price) || 0,
        deliveryTime: formData.deliveryTime || '',
        description: formData.description || '',
        category: formData.category || 'Branding',
        examples: []
      };
      setServices(prev => [...prev, newService]);
    }
    resetForm();
  };

  const resetForm = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({ name: '', price: 0, deliveryTime: '', description: '', category: 'Branding' });
  };

  const startEdit = (service: Service) => {
    setFormData(service);
    setEditingId(service.id);
    setIsAdding(true);
  };

  const deleteService = (id: string) => {
    if (confirm('Supprimer ce service ?')) {
      setServices(prev => prev.filter(s => s.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Services & Tarifs</h2>
        <button 
          onClick={() => setIsAdding(true)}
          className="gold-bg text-black p-2 rounded-full hover:scale-105 transition-transform"
        >
          <Plus size={24} />
        </button>
      </div>

      {isAdding && (
        <div className="glass rounded-2xl p-6 space-y-4 border gold-border/30">
          <h3 className="font-bold text-lg">{editingId ? 'Modifier le service' : 'Nouveau service'}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input 
              type="text" 
              placeholder="Nom du service" 
              className="bg-black/50 border border-white/10 rounded-xl p-3 focus:ring-1 ring-[#D4AF37] outline-none"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
            <input 
              type="number" 
              placeholder="Prix (HTG)" 
              className="bg-black/50 border border-white/10 rounded-xl p-3 focus:ring-1 ring-[#D4AF37] outline-none"
              value={formData.price}
              onChange={e => setFormData({...formData, price: Number(e.target.value)})}
            />
            <input 
              type="text" 
              placeholder="Délai (ex: 1 semaine)" 
              className="bg-black/50 border border-white/10 rounded-xl p-3 focus:ring-1 ring-[#D4AF37] outline-none"
              value={formData.deliveryTime}
              onChange={e => setFormData({...formData, deliveryTime: e.target.value})}
            />
            <select 
              className="bg-black/50 border border-white/10 rounded-xl p-3 focus:ring-1 ring-[#D4AF37] outline-none"
              value={formData.category}
              onChange={e => setFormData({...formData, category: e.target.value})}
            >
              <option value="Branding">Branding</option>
              <option value="Marketing">Marketing</option>
              <option value="Photographie">Photographie</option>
              <option value="Digital">Digital</option>
            </select>
          </div>
          <textarea 
            placeholder="Description..." 
            className="w-full bg-black/50 border border-white/10 rounded-xl p-3 h-24 focus:ring-1 ring-[#D4AF37] outline-none"
            value={formData.description}
            onChange={e => setFormData({...formData, description: e.target.value})}
          />
          <div className="flex gap-2">
            <button onClick={handleSave} className="flex-1 gold-bg text-black font-bold p-3 rounded-xl">Sauvegarder</button>
            <button onClick={resetForm} className="px-6 border border-white/10 rounded-xl">Annuler</button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {services.map(service => (
          <div key={service.id} className="glass rounded-2xl p-5 border border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="space-y-1">
              <span className="text-[10px] gold-text font-bold uppercase tracking-widest">{service.category}</span>
              <h4 className="text-lg font-bold">{service.name}</h4>
              <div className="flex gap-4 text-xs text-gray-400">
                <span className="flex items-center gap-1"><DollarSign size={12}/> {service.price} HTG</span>
                <span className="flex items-center gap-1"><Clock size={12}/> {service.deliveryTime}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => startEdit(service)} className="p-2 text-gray-400 hover:text-white"><Edit2 size={18}/></button>
              <button onClick={() => deleteService(service.id)} className="p-2 text-gray-400 hover:text-red-500"><Trash2 size={18}/></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;

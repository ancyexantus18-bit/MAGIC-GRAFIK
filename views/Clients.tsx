
import React, { useState } from 'react';
import { UserPlus, Search, Phone, MoreVertical, ExternalLink } from 'lucide-react';
import { Client, Order } from '../types';

interface ClientsProps {
  clients: Client[];
  setClients: React.Dispatch<React.SetStateAction<Client[]>>;
  orders: Order[];
}

const Clients: React.FC<ClientsProps> = ({ clients, setClients, orders }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [newClient, setNewClient] = useState({ name: '', whatsapp: '', notes: '' });

  const handleAdd = () => {
    if (!newClient.name) return;
    const client: Client = {
      id: Math.random().toString(36).substr(2, 9),
      name: newClient.name,
      whatsapp: newClient.whatsapp,
      notes: newClient.notes,
      createdAt: new Date().toISOString()
    };
    setClients([...clients, client]);
    setNewClient({ name: '', whatsapp: '', notes: '' });
    setIsAdding(false);
  };

  const getClientStats = (clientId: string) => {
    const clientOrders = orders.filter(o => o.clientId === clientId);
    const totalSpent = clientOrders.filter(o => o.status === 'Payé' || o.status === 'Livré').reduce((acc, curr) => acc + curr.amount, 0);
    return { count: clientOrders.length, totalSpent };
  };

  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.whatsapp.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Mes Clients</h2>
        <button onClick={() => setIsAdding(true)} className="gold-bg text-black p-2 rounded-full"><UserPlus size={24}/></button>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-4 text-gray-500" size={18} />
        <input 
          type="text" 
          placeholder="Rechercher un client..."
          className="w-full bg-white/5 border border-white/10 rounded-xl p-4 pl-12 focus:ring-1 ring-[#D4AF37] outline-none"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      {isAdding && (
        <div className="glass rounded-2xl p-6 space-y-4 border gold-border/30">
          <input 
            type="text" 
            placeholder="Nom complet" 
            className="w-full bg-black/50 border border-white/10 rounded-xl p-3"
            value={newClient.name}
            onChange={e => setNewClient({...newClient, name: e.target.value})}
          />
          <input 
            type="text" 
            placeholder="WhatsApp" 
            className="w-full bg-black/50 border border-white/10 rounded-xl p-3"
            value={newClient.whatsapp}
            onChange={e => setNewClient({...newClient, whatsapp: e.target.value})}
          />
          <textarea 
            placeholder="Notes..." 
            className="w-full bg-black/50 border border-white/10 rounded-xl p-3 h-20"
            value={newClient.notes}
            onChange={e => setNewClient({...newClient, notes: e.target.value})}
          />
          <div className="flex gap-2">
            <button onClick={handleAdd} className="flex-1 gold-bg text-black font-bold p-3 rounded-xl">Ajouter</button>
            <button onClick={() => setIsAdding(false)} className="px-6 border border-white/10 rounded-xl">Annuler</button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {filteredClients.map(client => {
          const stats = getClientStats(client.id);
          return (
            <div key={client.id} className="glass rounded-2xl p-4 flex justify-between items-center border border-white/5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl gold-bg flex items-center justify-center text-black font-bold text-lg uppercase">
                  {client.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold">{client.name}</h4>
                  <p className="text-xs text-gray-500 flex items-center gap-1"><Phone size={10}/> {client.whatsapp}</p>
                </div>
              </div>
              <div className="text-right flex items-center gap-4">
                <div className="hidden md:block">
                  <p className="text-[10px] text-gray-500 uppercase font-bold">Dépensé</p>
                  <p className="font-bold gold-text">{stats.totalSpent} HTG</p>
                </div>
                <a 
                  href={`https://wa.me/${client.whatsapp.replace(/\s+/g, '')}`} 
                  target="_blank" 
                  className="p-3 bg-green-500/10 text-green-400 rounded-xl"
                >
                  <ExternalLink size={18}/>
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Clients;

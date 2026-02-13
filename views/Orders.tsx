
import React, { useState } from 'react';
import { Plus, Check, Clock, Truck, User } from 'lucide-react';
import { Order, OrderStatus, Client, Service } from '../types';

interface OrdersProps {
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  clients: Client[];
  setClients: React.Dispatch<React.SetStateAction<Client[]>>;
  services: Service[];
}

const Orders: React.FC<OrdersProps> = ({ orders, setOrders, clients, setClients, services }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [filter, setFilter] = useState<OrderStatus | 'All'>('All');

  const [form, setForm] = useState({ clientName: '', serviceId: '', amount: 0, notes: '' });

  const handleCreate = () => {
    if (!form.clientName || !form.serviceId) return;

    // Rechercher si le client existe déjà
    let targetClientId = '';
    const existingClient = clients.find(c => c.name.trim().toLowerCase() === form.clientName.trim().toLowerCase());

    if (existingClient) {
      targetClientId = existingClient.id;
    } else {
      // Créer un nouveau client automatiquement
      const newClientId = Math.random().toString(36).substr(2, 9);
      const newClientRecord: Client = {
        id: newClientId,
        name: form.clientName.trim(),
        whatsapp: '',
        notes: 'Client ajouté automatiquement via commande',
        createdAt: new Date().toISOString()
      };
      setClients(prev => [...prev, newClientRecord]);
      targetClientId = newClientId;
    }

    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9),
      clientId: targetClientId,
      serviceId: form.serviceId,
      amount: form.amount || services.find(s => s.id === form.serviceId)?.price || 0,
      status: OrderStatus.PENDING,
      orderDate: new Date().toISOString(),
      notes: form.notes
    };

    setOrders([newOrder, ...orders]);
    setForm({ clientName: '', serviceId: '', amount: 0, notes: '' });
    setIsAdding(false);
  };

  const updateStatus = (id: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  };

  const getStatusIcon = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.PENDING: return <Clock size={16} className="text-yellow-500"/>;
      case OrderStatus.PAID: return <Check size={16} className="text-blue-500"/>;
      case OrderStatus.IN_PROGRESS: return <Truck size={16} className="text-purple-500"/>;
      case OrderStatus.DELIVERED: return <Check size={16} className="text-green-500"/>;
    }
  };

  const filteredOrders = filter === 'All' ? orders : orders.filter(o => o.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Suivi Commandes</h2>
        <button onClick={() => setIsAdding(true)} className="gold-bg text-black p-2 rounded-full"><Plus size={24}/></button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {['All', ...Object.values(OrderStatus)].map(s => (
          <button 
            key={s} 
            onClick={() => setFilter(s as any)}
            className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
              filter === s ? 'gold-bg text-black' : 'glass text-gray-400'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {isAdding && (
        <div className="glass rounded-2xl p-6 space-y-4 border gold-border/30 animate-in slide-in-from-top duration-300">
          <div className="relative">
            <User size={18} className="absolute left-3 top-3.5 text-gray-500" />
            <input 
              type="text" 
              list="client-suggestions"
              placeholder="Nom du Client (Saisie libre)" 
              className="w-full bg-black/50 border border-white/10 rounded-xl p-3 pl-10 focus:ring-1 ring-[#D4AF37] outline-none"
              value={form.clientName}
              onChange={e => setForm({...form, clientName: e.target.value})}
            />
            <datalist id="client-suggestions">
              {clients.map(c => <option key={c.id} value={c.name} />)}
            </datalist>
          </div>

          <select 
            className="w-full bg-black/50 border border-white/10 rounded-xl p-3 focus:ring-1 ring-[#D4AF37] outline-none"
            value={form.serviceId}
            onChange={e => {
              const s = services.find(srv => srv.id === e.target.value);
              setForm({...form, serviceId: e.target.value, amount: s ? s.price : 0});
            }}
          >
            <option value="">Sélectionner Service</option>
            {services.map(s => <option key={s.id} value={s.id}>{s.name} ({s.price} HTG)</option>)}
          </select>

          <div className="relative">
            <span className="absolute left-3 top-3.5 text-gray-500 text-xs font-bold">HTG</span>
            <input 
              type="number" 
              placeholder="Prix personnalisé" 
              className="w-full bg-black/50 border border-white/10 rounded-xl p-3 pl-12 focus:ring-1 ring-[#D4AF37] outline-none"
              value={form.amount}
              onChange={e => setForm({...form, amount: Number(e.target.value)})}
            />
          </div>

          <textarea 
            placeholder="Notes sur la commande..." 
            className="w-full bg-black/50 border border-white/10 rounded-xl p-3 h-20 focus:ring-1 ring-[#D4AF37] outline-none"
            value={form.notes}
            onChange={e => setForm({...form, notes: e.target.value})}
          />

          <div className="flex gap-2">
            <button onClick={handleCreate} className="flex-1 gold-bg text-black font-bold p-3 rounded-xl transition-transform active:scale-95">Confirmer</button>
            <button onClick={() => setIsAdding(false)} className="px-6 border border-white/10 rounded-xl hover:bg-white/5">Annuler</button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {filteredOrders.length === 0 ? (
          <div className="text-center py-12 text-gray-500 italic">Aucune commande trouvée.</div>
        ) : filteredOrders.map(order => {
          const client = clients.find(c => c.id === order.clientId);
          const service = services.find(s => s.id === order.serviceId);
          return (
            <div key={order.id} className="glass rounded-2xl p-5 border border-white/5 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-lg">{client?.name || 'Inconnu'}</h4>
                  <p className="text-xs gold-text uppercase font-bold tracking-widest">{service?.name || 'Service supprimé'}</p>
                </div>
                <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase flex items-center gap-2 ${
                  order.status === OrderStatus.PENDING ? 'bg-yellow-500/10 text-yellow-500' :
                  order.status === OrderStatus.PAID ? 'bg-blue-500/10 text-blue-400' :
                  order.status === OrderStatus.IN_PROGRESS ? 'bg-purple-500/10 text-purple-400' :
                  'bg-green-500/10 text-green-400'
                }`}>
                  {getStatusIcon(order.status)}
                  {order.status}
                </div>
              </div>

              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-400">{new Date(order.orderDate).toLocaleDateString()}</span>
                <span className="font-bold text-lg">{order.amount} HTG</span>
              </div>

              <div className="flex gap-2 pt-2 border-t border-white/5 overflow-x-auto pb-1 scrollbar-hide">
                {Object.values(OrderStatus).map(st => (
                  <button 
                    key={st}
                    onClick={() => updateStatus(order.id, st)}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold whitespace-nowrap border transition-all ${
                      order.status === st ? 'gold-bg text-black border-[#D4AF37]' : 'border-white/10 text-gray-500 hover:text-white'
                    }`}
                  >
                    Marquer {st}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Orders;

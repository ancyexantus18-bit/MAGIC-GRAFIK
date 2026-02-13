
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Tag, 
  Smartphone, 
  Users, 
  ShoppingBag, 
  TrendingUp, 
  Image as ImageIcon, 
  Settings as SettingsIcon,
  Sparkles
} from 'lucide-react';
import { INITIAL_SERVICES, DEFAULT_CONFIG } from './constants';
import { Service, Client, Order, BusinessConfig, PortfolioItem, OrderStatus } from './types';

// Views
import Dashboard from './views/Dashboard';
import Services from './views/Services';
import VisualGenerator from './views/VisualGenerator';
import Clients from './views/Clients';
import Orders from './views/Orders';
import Revenue from './views/Revenue';
import Portfolio from './views/Portfolio';
import Settings from './views/Settings';

const STORAGE_KEY = 'magic_grafik_data_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [services, setServices] = useState<Service[]>(INITIAL_SERVICES);
  const [clients, setClients] = useState<Client[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [config, setConfig] = useState<BusinessConfig>(DEFAULT_CONFIG);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.services) setServices(parsed.services);
        if (parsed.clients) setClients(parsed.clients);
        if (parsed.orders) setOrders(parsed.orders);
        if (parsed.config) setConfig(parsed.config);
        if (parsed.portfolio) setPortfolio(parsed.portfolio);
      } catch (e) {
        console.error("Failed to parse stored data", e);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        services, clients, orders, config, portfolio
      }));
    }
  }, [services, clients, orders, config, portfolio, isLoaded]);

  const navigation = [
    { id: 'dashboard', label: 'Board', icon: LayoutDashboard },
    { id: 'services', label: 'Tarifs', icon: Tag },
    { id: 'generator', label: 'Magic', icon: Smartphone },
    { id: 'orders', label: 'Projets', icon: ShoppingBag },
    { id: 'clients', label: 'Clients', icon: Users },
    { id: 'revenue', label: 'Revenus', icon: TrendingUp },
    { id: 'portfolio', label: 'Galerie', icon: ImageIcon },
    { id: 'settings', label: 'Config', icon: SettingsIcon },
  ];

  const renderView = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard 
        stats={{
          monthlyRevenue: orders.filter(o => {
            const d = new Date(o.orderDate);
            return (o.status === OrderStatus.PAID || o.status === OrderStatus.DELIVERED) && d.getMonth() === new Date().getMonth();
          }).reduce((acc, curr) => acc + curr.amount, 0),
          monthlyOrders: orders.length,
          pendingOrders: orders.filter(o => o.status === OrderStatus.PENDING || o.status === OrderStatus.IN_PROGRESS).length,
          deliveredOrders: orders.filter(o => o.status === OrderStatus.DELIVERED).length,
        }}
        onNavigate={setActiveTab} 
      />;
      case 'services': return <Services services={services} setServices={setServices} />;
      case 'generator': return <VisualGenerator services={services} portfolio={portfolio} config={config} />;
      case 'orders': return <Orders orders={orders} setOrders={setOrders} clients={clients} setClients={setClients} services={services} />;
      case 'clients': return <Clients clients={clients} setClients={setClients} orders={orders} />;
      case 'revenue': return <Revenue orders={orders} services={services} />;
      case 'portfolio': return <Portfolio portfolio={portfolio} setPortfolio={setPortfolio} />;
      case 'settings': return <Settings config={config} setConfig={setConfig} />;
      default: return <Dashboard stats={{ monthlyRevenue: 0, monthlyOrders: 0, pendingOrders: 0, deliveredOrders: 0 }} onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen pb-24 md:pb-0 md:pl-20 bg-[#050505] text-white selection:bg-[#D4AF37] selection:text-black">
      {/* Header (Mobile) */}
      <header className="md:hidden sticky top-0 z-40 glass px-6 py-4 flex justify-between items-center border-b border-white/5 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 gold-bg rounded-xl flex items-center justify-center text-black font-black shadow-[0_0_20px_rgba(212,175,55,0.3)]">MG</div>
          <h1 className="text-xl font-black tracking-tighter uppercase gold-text">Magic Control</h1>
        </div>
        <img src={config.profileImage} alt="Profile" className="w-10 h-10 rounded-full object-cover border-2 border-[#D4AF37] shadow-lg" />
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto p-6 md:p-12 animate-in fade-in duration-1000">
        {renderView()}
      </main>

      {/* Navigation (Bottom Mobile / Sidebar Desktop) */}
      <nav className="fixed bottom-0 left-0 right-0 md:top-0 md:bottom-0 md:w-24 glass border-t md:border-t-0 md:border-r border-white/5 z-40 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
        <div className="flex md:flex-col justify-around md:justify-start items-center p-3 md:p-6 h-full md:gap-8">
          <div className="hidden md:flex mb-10">
            <div className="w-14 h-14 rounded-2xl gold-bg flex items-center justify-center text-black font-black text-xl shadow-[0_0_25px_rgba(212,175,55,0.4)]">MG</div>
          </div>
          {navigation.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center p-3 rounded-2xl transition-all duration-300 relative group ${
                activeTab === item.id 
                  ? 'bg-[#D4AF37]/10 text-[#D4AF37] shadow-inner' 
                  : 'text-gray-500 hover:text-white'
              }`}
            >
              <item.icon size={28} className={activeTab === item.id ? 'stroke-[2.5px]' : 'stroke-[1.5px]'} />
              <span className="text-[8px] mt-2 font-black uppercase tracking-widest md:hidden">{item.label}</span>
              {activeTab === item.id && (
                <div className="absolute -left-1 w-1 h-8 gold-bg rounded-full hidden md:block" />
              )}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}

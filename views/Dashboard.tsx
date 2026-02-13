
import React from 'react';
import { BarChart, Bar, ResponsiveContainer } from 'recharts';
import { 
  PlusCircle, 
  Smartphone, 
  Users, 
  Grid,
  TrendingUp,
  Clock,
  CheckCircle2,
  Sparkles,
  Zap,
  Activity
} from 'lucide-react';

interface DashboardProps {
  stats: {
    monthlyRevenue: number;
    monthlyOrders: number;
    pendingOrders: number;
    deliveredOrders: number;
  };
  onNavigate: (tab: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ stats, onNavigate }) => {
  // Moteur d'insights local
  const getMagicInsight = () => {
    if (stats.pendingOrders > 5) return "Forte demande ! Pensez à augmenter vos tarifs ou vos délais de livraison.";
    if (stats.monthlyRevenue > 10000) return "Excellent mois ! C'est le moment d'investir dans de nouveaux équipements.";
    if (stats.monthlyOrders === 0) return "Lancez une promotion 'Magic Week' sur WhatsApp pour attirer vos premiers clients !";
    return "Qualité et rapidité sont les clés du succès. Continuez à créer de la magie !";
  };

  const workloadPercentage = Math.min((stats.pendingOrders / 10) * 100, 100);

  const chartData = [
    { name: 'S1', val: 4000 },
    { name: 'S2', val: 3000 },
    { name: 'S3', val: 5000 },
    { name: 'S4', val: stats.monthlyRevenue || 1200 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div className="space-y-1">
          <span className="text-gray-400 font-medium tracking-tight">Bienvenue, Chef !</span>
          <h2 className="text-3xl font-bold tracking-tighter">Tableau de Bord</h2>
        </div>
        <div className="glass px-4 py-2 rounded-full border border-[#D4AF37]/30 flex items-center gap-2">
          <Activity size={16} className="text-green-500 animate-pulse" />
          <span className="text-[10px] font-bold gold-text uppercase">Studio Prêt</span>
        </div>
      </div>

      {/* INSIGHT CARD (LOCAL) */}
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-[#D4AF37] to-amber-600 rounded-3xl blur opacity-20 transition duration-1000"></div>
        <div className="relative glass rounded-3xl p-6 border border-white/10 overflow-hidden">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 gold-bg rounded-lg text-black shadow-lg">
              <Sparkles size={20} />
            </div>
            <h4 className="text-sm font-black uppercase tracking-widest gold-text">Magic Insight</h4>
          </div>
          <p className="text-sm text-gray-200 leading-relaxed font-medium italic">"{getMagicInsight()}"</p>
        </div>
      </div>

      {/* Main Revenue Card */}
      <div className="glass rounded-3xl p-8 relative overflow-hidden border border-white/10 bg-gradient-to-br from-[#0a0a0a] to-[#1a1a1a]">
        <div className="absolute top-0 right-0 p-8 text-white/5 pointer-events-none">
          <TrendingUp size={120} />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="space-y-2">
            <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">Revenus Mensuels</p>
            <div className="flex items-end gap-2">
              <h3 className="text-5xl font-black gold-text tracking-tighter">{stats.monthlyRevenue.toLocaleString()}</h3>
              <span className="text-xl font-bold text-gray-500 mb-1">HTG</span>
            </div>
          </div>
          <div className="w-full md:w-48 h-16">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <Bar dataKey="val" fill="#D4AF37" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Workload Section */}
      <div className="glass rounded-3xl p-6 border border-white/5 space-y-4 shadow-xl">
        <div className="flex justify-between items-center">
          <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
            <Zap size={14} className="gold-text" /> Capacité Actuelle
          </h4>
          <span className="text-xs font-black">{stats.pendingOrders}/10 Projets</span>
        </div>
        <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/10">
          <div 
            className="h-full rounded-full bg-gradient-to-r from-[#D4AF37] to-amber-200 transition-all duration-1000 shadow-[0_0_15px_rgba(212,175,55,0.4)]"
            style={{ width: `${workloadPercentage}%` }}
          />
        </div>
      </div>

      {/* Status Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass rounded-3xl p-5 border border-white/5 hover:border-[#D4AF37]/30 transition-all cursor-pointer group" onClick={() => onNavigate('orders')}>
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-blue-500/10 text-blue-400 rounded-2xl group-hover:scale-110 transition-transform shadow-inner"><Clock size={20} /></div>
            <span className="text-[9px] font-black text-gray-500 uppercase tracking-tighter">En cours</span>
          </div>
          <p className="text-4xl font-black tracking-tighter">{stats.pendingOrders}</p>
        </div>
        <div className="glass rounded-3xl p-5 border border-white/5 hover:border-[#D4AF37]/30 transition-all cursor-pointer group" onClick={() => onNavigate('orders')}>
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-green-500/10 text-green-400 rounded-2xl group-hover:scale-110 transition-transform shadow-inner"><CheckCircle2 size={20} /></div>
            <span className="text-[9px] font-black text-gray-500 uppercase tracking-tighter">Livrées</span>
          </div>
          <p className="text-4xl font-black tracking-tighter">{stats.deliveredOrders}</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: PlusCircle, label: 'Nouvelle Commande', tab: 'orders' },
          { icon: Smartphone, label: 'Magic Ticket', tab: 'generator' },
          { icon: Users, label: 'Mes Clients', tab: 'clients' },
          { icon: Grid, label: 'Portfolio', tab: 'portfolio' },
        ].map((item, i) => (
          <button 
            key={i}
            onClick={() => onNavigate(item.tab)}
            className="flex flex-col items-center justify-center gap-3 p-5 glass rounded-[32px] hover:bg-white/10 transition-all active:scale-95 border-white/5 shadow-lg"
          >
            <item.icon className="gold-text" size={26} />
            <span className="font-black text-[9px] uppercase tracking-widest text-center">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;

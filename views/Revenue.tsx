
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { BarChart3, TrendingUp, Trophy, BrainCircuit, Target, ArrowUpRight } from 'lucide-react';
import { Order, OrderStatus, Service } from '../types';

interface RevenueProps {
  orders: Order[];
  services: Service[];
}

const Revenue: React.FC<RevenueProps> = ({ orders, services }) => {
  const paidOrders = orders.filter(o => o.status === OrderStatus.PAID || o.status === OrderStatus.DELIVERED);
  
  const totalRevenue = paidOrders.reduce((acc, curr) => acc + curr.amount, 0);
  const monthlyRevenue = paidOrders.filter(o => {
    const d = new Date(o.orderDate);
    return d.getMonth() === new Date().getMonth() && d.getFullYear() === new Date().getFullYear();
  }).reduce((acc, curr) => acc + curr.amount, 0);
  
  const serviceSales: Record<string, number> = {};
  const serviceRevenue: Record<string, number> = {};
  
  paidOrders.forEach(o => {
    serviceSales[o.serviceId] = (serviceSales[o.serviceId] || 0) + 1;
    serviceRevenue[o.serviceId] = (serviceRevenue[o.serviceId] || 0) + o.amount;
  });
  
  const bestSalesId = Object.entries(serviceSales).sort((a,b) => b[1] - a[1])[0]?.[0];
  const bestRevenueId = Object.entries(serviceRevenue).sort((a,b) => b[1] - a[1])[0]?.[0];
  
  const bestSalesService = services.find(s => s.id === bestSalesId);
  const bestRevenueService = services.find(s => s.id === bestRevenueId);

  const chartData = Object.entries(serviceRevenue).map(([id, val]) => ({
    name: services.find(s => s.id === id)?.name || 'Inconnu',
    value: val
  }));

  const COLORS = ['#D4AF37', '#8B5CF6', '#3B82F6', '#10B981', '#F59E0B'];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Analyses & Business Intelligence</h2>
        <div className="p-2 glass rounded-lg border border-white/10">
          <BrainCircuit className="gold-text" size={24} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass rounded-3xl p-6 border border-white/10 bg-gradient-to-br from-black to-[#D4AF37]/5">
          <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-1">Total Historique</p>
          <div className="flex items-baseline gap-1">
            <h3 className="text-3xl font-black">{totalRevenue.toLocaleString()}</h3>
            <span className="text-gray-500 text-xs font-bold">HTG</span>
          </div>
        </div>
        <div className="glass rounded-3xl p-6 border border-white/10 bg-gradient-to-br from-black to-blue-500/5">
          <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-1">Mois en cours</p>
          <div className="flex items-baseline gap-1">
            <h3 className="text-3xl font-black gold-text">{monthlyRevenue.toLocaleString()}</h3>
            <span className="text-gray-500 text-xs font-bold">HTG</span>
          </div>
        </div>
        <div className="glass rounded-3xl p-6 border border-white/10 bg-gradient-to-br from-black to-green-500/5">
          <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-1">Panier Moyen</p>
          <div className="flex items-baseline gap-1">
            <h3 className="text-3xl font-black">
              {paidOrders.length > 0 ? Math.round(totalRevenue / paidOrders.length).toLocaleString() : 0}
            </h3>
            <span className="text-gray-500 text-xs font-bold">HTG</span>
          </div>
        </div>
      </div>

      {/* Intelligence Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="glass rounded-3xl p-6 border border-white/5 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Target className="text-blue-400" size={18} />
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Le plus populaire</h4>
          </div>
          <div className="flex justify-between items-center">
            <div>
              <p className="text-xl font-bold">{bestSalesService?.name || '---'}</p>
              <p className="text-xs text-gray-500">{serviceSales[bestSalesId || ''] || 0} ventes réalisées</p>
            </div>
            <ArrowUpRight className="text-green-500" size={24} />
          </div>
        </div>

        <div className="glass rounded-3xl p-6 border border-white/5 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Trophy className="gold-text" size={18} />
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Le plus rentable</h4>
          </div>
          <div className="flex justify-between items-center">
            <div>
              <p className="text-xl font-bold gold-text">{bestRevenueService?.name || '---'}</p>
              <p className="text-xs text-gray-500">Génère {serviceRevenue[bestRevenueId || '']?.toLocaleString() || 0} HTG</p>
            </div>
            <TrendingUp className="gold-text" size={24} />
          </div>
        </div>
      </div>

      {/* Distribution Chart */}
      <div className="glass rounded-[40px] p-8 border border-white/10">
        <h4 className="font-bold text-gray-400 mb-8 flex items-center gap-2 uppercase text-xs tracking-widest">
          <BarChart3 size={16}/> Répartition Financière
        </h4>
        <div className="h-72">
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie 
                  data={chartData} 
                  cx="50%" 
                  cy="50%" 
                  innerRadius={80} 
                  outerRadius={100} 
                  paddingAngle={8} 
                  dataKey="value"
                  stroke="none"
                >
                  {chartData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '20px', color: '#fff' }}
                  itemStyle={{ color: '#D4AF37' }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-gray-500 italic">Pas encore de données de ventes.</div>
          )}
        </div>
        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-4">
          {chartData.map((d, i) => (
            <div key={i} className="flex flex-col p-3 rounded-2xl bg-white/5 border border-white/5">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full" style={{backgroundColor: COLORS[i % COLORS.length]}}></div>
                <span className="text-[10px] font-bold text-gray-400 uppercase truncate">{d.name}</span>
              </div>
              <span className="font-bold text-sm">{d.value.toLocaleString()} HTG</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Revenue;

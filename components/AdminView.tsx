import React from 'react';
import { useApp } from '../context/AppContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { DollarSign, TrendingUp, ShoppingBag, Activity } from 'lucide-react';

export const AdminView: React.FC = () => {
  const { orders, getDeveloperRevenue, getTotalRevenue } = useApp();

  // Prepare data for charts (grouped by minute for "Real-time" feel)
  const chartData = orders.slice().reverse().map((order, index) => ({
    name: new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    amount: order.total,
    commission: order.total * 0.001
  })).slice(0, 10); // Last 10 orders

  const totalRevenue = getTotalRevenue();
  const developerRevenue = getDeveloperRevenue();
  const totalOrders = orders.length;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Painel do Desenvolvedor</h1>
            <p className="text-gray-500 mt-1">Rastreamento de lucros em tempo real & análise do sistema</p>
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-gray-200">
             <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
             <span className="text-sm font-medium text-gray-600">Sistema Online</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard 
            title="Volume Total de Vendas" 
            value={`R$ ${totalRevenue.toFixed(2)}`} 
            icon={<ShoppingBag className="text-blue-500" />} 
            trend="+12% hoje"
          />
          <StatCard 
            title="Total de Pedidos" 
            value={totalOrders.toString()} 
            icon={<Activity className="text-purple-500" />} 
            trend="Ativo agora"
          />
          <StatCard 
            title="Comissão do Desenvolvedor (0,1%)" 
            value={`R$ ${developerRevenue.toFixed(4)}`} 
            icon={<DollarSign className="text-green-500" />} 
            isHighlighted
            trend="Pagamento Instantâneo"
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Sales Flow */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
              <TrendingUp size={20} className="text-gray-400" /> Fluxo de Transações Recentes
            </h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                    cursor={{fill: '#f9fafb'}}
                    formatter={(value: number) => [`R$ ${value.toFixed(2)}`, 'Valor']}
                  />
                  <Bar dataKey="amount" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Commission Growth */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
             <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
              <DollarSign size={20} className="text-gray-400" /> Acúmulo de Comissão
            </h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                  <Tooltip 
                     contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                     formatter={(value: number) => [`R$ ${value.toFixed(4)}`, 'Comissão']}
                  />
                  <Line type="monotone" dataKey="commission" stroke="#10b981" strokeWidth={3} dot={{r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff'}} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Ledger */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-bold text-gray-800">Livro de Transações Recentes</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600">
              <thead className="bg-gray-50 text-gray-500 font-medium">
                <tr>
                  <th className="px-6 py-4">ID do Pedido</th>
                  <th className="px-6 py-4">Hora</th>
                  <th className="px-6 py-4">Total do Pedido</th>
                  <th className="px-6 py-4">Comissão (0,1%)</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {orders.map(order => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-mono">#{order.id.toUpperCase()}</td>
                    <td className="px-6 py-4">{new Date(order.createdAt).toLocaleString()}</td>
                    <td className="px-6 py-4 font-medium text-gray-900">R$ {order.total.toFixed(2)}</td>
                    <td className="px-6 py-4 font-bold text-green-600">+R$ {(order.total * 0.001).toFixed(4)}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                        order.status === 'completed' ? 'bg-gray-100 text-gray-600' : 'bg-blue-50 text-blue-600'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {orders.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-gray-400">Nenhuma transação registrada ainda.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode; isHighlighted?: boolean; trend: string }> = ({ title, value, icon, isHighlighted, trend }) => (
  <div className={`p-6 rounded-2xl shadow-sm border transition-all hover:shadow-md ${isHighlighted ? 'bg-gray-900 text-white border-gray-800' : 'bg-white text-gray-800 border-gray-100'}`}>
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl ${isHighlighted ? 'bg-gray-800' : 'bg-gray-50'}`}>
        {icon}
      </div>
      <span className={`text-xs font-medium px-2 py-1 rounded-full ${isHighlighted ? 'bg-gray-800 text-green-400' : 'bg-green-50 text-green-600'}`}>
        {trend}
      </span>
    </div>
    <p className={`text-sm mb-1 ${isHighlighted ? 'text-gray-400' : 'text-gray-500'}`}>{title}</p>
    <h3 className="text-3xl font-bold tracking-tight">{value}</h3>
  </div>
);
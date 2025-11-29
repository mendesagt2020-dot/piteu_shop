import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Clock, CheckCircle, ChefHat } from 'lucide-react';
import { Order } from '../types';

export const KitchenView: React.FC = () => {
  const { orders, updateOrderStatus } = useApp();
  
  // Filter out completed orders to keep the board clean, or show last 5
  const activeOrders = orders.filter(o => o.status !== 'completed').sort((a, b) => b.createdAt - a.createdAt);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-6">
      <header className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-orange-500 p-2 rounded-lg">
            <ChefHat size={28} className="text-white" />
          </div>
          <div>
             <h1 className="text-2xl font-bold">Sistema da Cozinha</h1>
             <p className="text-slate-400 text-sm">Gerencie pedidos e tempos de preparo</p>
          </div>
        </div>
        <div className="bg-slate-800 px-4 py-2 rounded-lg border border-slate-700">
           <span className="text-orange-400 font-bold">{activeOrders.length}</span> Pedidos Ativos
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {activeOrders.map(order => (
          <OrderCard key={order.id} order={order} onUpdate={updateOrderStatus} />
        ))}
        {activeOrders.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center py-20 text-slate-500">
            <ChefHat size={64} className="mb-4 opacity-20" />
            <p className="text-xl font-light">Tudo limpo! Sem pedidos pendentes.</p>
          </div>
        )}
      </div>
    </div>
  );
};

const OrderCard: React.FC<{ order: Order; onUpdate: (id: string, status: any, time?: number) => void }> = ({ order, onUpdate }) => {
  const [prepTime, setPrepTime] = useState<string>('15');

  const statusColors = {
    pending: 'bg-yellow-500/10 border-yellow-500/50 text-yellow-500',
    preparing: 'bg-blue-500/10 border-blue-500/50 text-blue-500',
    ready: 'bg-green-500/10 border-green-500/50 text-green-500',
    completed: 'bg-gray-500/10 border-gray-500/50 text-gray-500',
  };

  const statusLabels = {
    pending: 'Pendente',
    preparing: 'Preparando',
    ready: 'Pronto',
    completed: 'Concluído'
  };

  return (
    <div className={`bg-slate-800 rounded-xl border-l-4 p-5 shadow-lg flex flex-col h-full ${
      order.status === 'pending' ? 'border-yellow-500' : 
      order.status === 'preparing' ? 'border-blue-500' : 
      order.status === 'ready' ? 'border-green-500' : 'border-gray-500'
    }`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className="text-xs text-slate-400 uppercase tracking-wider">Pedido ID</span>
          <h3 className="font-mono text-xl font-bold">#{order.id.toUpperCase()}</h3>
        </div>
        <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${statusColors[order.status]}`}>
          {statusLabels[order.status]}
        </span>
      </div>

      <div className="flex-1 space-y-3 mb-6">
        {order.items.map((item, idx) => (
          <div key={idx} className="flex justify-between items-center text-sm border-b border-slate-700/50 pb-2 last:border-0">
            <span className="text-slate-200"><span className="font-bold text-orange-400">{item.quantity}x</span> {item.name}</span>
          </div>
        ))}
      </div>

      <div className="mt-auto space-y-3">
        {order.status === 'pending' && (
          <div className="bg-slate-700/50 p-3 rounded-lg">
            <label className="block text-xs text-slate-400 mb-2">Tempo estimado (mins)</label>
            <div className="flex gap-2">
              <input 
                type="number" 
                value={prepTime} 
                onChange={(e) => setPrepTime(e.target.value)}
                className="w-16 bg-slate-900 border border-slate-600 rounded px-2 py-1 text-center text-white focus:outline-none focus:border-orange-500"
              />
              <button 
                onClick={() => onUpdate(order.id, 'preparing', parseInt(prepTime))}
                className="flex-1 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium py-1.5 rounded transition-colors"
              >
                Aceitar e Preparar
              </button>
            </div>
          </div>
        )}

        {order.status === 'preparing' && (
           <button 
             onClick={() => onUpdate(order.id, 'ready')}
             className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors"
           >
             <CheckCircle size={18} /> Marcar como Pronto
           </button>
        )}

        {order.status === 'ready' && (
           <button 
             onClick={() => onUpdate(order.id, 'completed')}
             className="w-full bg-slate-600 hover:bg-slate-500 text-white font-medium py-2 rounded-lg transition-colors"
           >
             Entregar / Concluir
           </button>
        )}
        
        <div className="text-center">
            <span className="text-xs text-slate-500 flex items-center justify-center gap-1">
                <Clock size={12} /> {new Date(order.createdAt).toLocaleTimeString()}
            </span>
        </div>
      </div>
    </div>
  );
};
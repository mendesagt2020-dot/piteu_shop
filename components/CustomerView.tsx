import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MenuItem, CartItem } from '../types';
import { ShoppingCart, Plus, Minus, ChefHat, Bell } from 'lucide-react';

export const CustomerView: React.FC = () => {
  const { menu, placeOrder, notifications, markNotificationRead } = useApp();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.reduce((acc, item) => {
      if (item.id === itemId) {
        if (item.quantity > 1) {
          acc.push({ ...item, quantity: item.quantity - 1 });
        }
      } else {
        acc.push(item);
      }
      return acc;
    }, [] as CartItem[]));
  };

  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const unreadCount = notifications.filter(n => !n.read).length;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    placeOrder("Guest Customer", cart);
    setCart([]);
    setIsCartOpen(false);
    setIsNotifOpen(true); // Auto open notifications to show confirmation
  };

  const filteredMenu = activeCategory === 'all' 
    ? menu 
    : menu.filter(item => item.category === activeCategory);

  const categories = [
    { id: 'all', label: 'Todos' },
    { id: 'pizza', label: 'Pizzas' },
    { id: 'burger', label: 'Hambúrgueres' },
    { id: 'drink', label: 'Bebidas' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20 relative">
      {/* Header */}
      <div className="bg-white shadow-sm sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-orange-500 p-2 rounded-lg text-white">
              <ChefHat size={24} />
            </div>
            <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Mall<span className="text-orange-500">Eats</span></h1>
          </div>
          
          <div className="flex gap-4">
             <button 
              onClick={() => setIsNotifOpen(!isNotifOpen)}
              className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <Bell size={24} className="text-gray-600" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs flex items-center justify-center rounded-full font-bold">
                  {unreadCount}
                </span>
              )}
            </button>

            <button 
              onClick={() => setIsCartOpen(!isCartOpen)}
              className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ShoppingCart size={24} className="text-gray-600" />
              {cart.length > 0 && (
                <span className="absolute top-1 right-1 w-5 h-5 bg-orange-500 text-white text-xs flex items-center justify-center rounded-full font-bold">
                  {cart.reduce((a,b) => a + b.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Notifications Drawer */}
      {isNotifOpen && (
        <div className="absolute right-0 top-16 w-full md:w-80 bg-white shadow-xl z-30 border-l border-gray-100 h-[calc(100vh-64px)] overflow-y-auto">
          <div className="p-4 border-b">
            <h2 className="font-bold text-gray-800">Notificações</h2>
          </div>
          <div className="p-2 space-y-2">
            {notifications.length === 0 ? (
               <p className="text-gray-400 text-center py-4 text-sm">Nenhuma notificação.</p>
            ) : (
              notifications.map(notif => (
                <div 
                  key={notif.id} 
                  className={`p-3 rounded-lg border text-sm transition-all ${notif.read ? 'bg-gray-50 border-gray-100 text-gray-500' : 'bg-white border-orange-200 shadow-sm text-gray-800'}`}
                  onClick={() => markNotificationRead(notif.id)}
                >
                   <div className="flex justify-between items-start mb-1">
                     <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${notif.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                       {notif.type === 'info' ? 'Info' : 'Sucesso'}
                     </span>
                     <span className="text-[10px] text-gray-400">{new Date(notif.timestamp).toLocaleTimeString()}</span>
                   </div>
                   <p>{notif.message}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Categories */}
      <div className="max-w-5xl mx-auto px-4 py-6 overflow-x-auto">
        <div className="flex gap-3">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat.id 
                ? 'bg-gray-900 text-white shadow-md' 
                : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Grid */}
      <div className="max-w-5xl mx-auto px-4 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMenu.map(item => (
            <div key={item.id} className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow group">
              <div className="relative h-48 mb-4 rounded-xl overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-bold text-gray-900 shadow-sm">
                  R$ {item.price.toFixed(2)}
                </div>
              </div>
              <h3 className="font-bold text-lg text-gray-800 mb-1">{item.name}</h3>
              <p className="text-gray-500 text-sm mb-4 line-clamp-2">{item.description}</p>
              <button 
                onClick={() => addToCart(item)}
                className="w-full bg-orange-50 text-orange-600 font-medium py-2 rounded-xl hover:bg-orange-100 transition-colors flex items-center justify-center gap-2"
              >
                <Plus size={18} /> Adicionar
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Cart Panel */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 flex justify-end">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slideInRight">
            <div className="p-6 border-b flex justify-between items-center bg-gray-50">
              <h2 className="text-xl font-bold text-gray-800">Seu Pedido</h2>
              <button onClick={() => setIsCartOpen(false)} className="text-gray-400 hover:text-gray-600">Fechar</button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-10 text-gray-400">
                  <ShoppingCart size={48} className="mx-auto mb-4 opacity-20" />
                  <p>Seu carrinho está vazio.</p>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex justify-between items-center">
                    <div className="flex gap-4 items-center">
                      <img src={item.image} alt="" className="w-16 h-16 rounded-lg object-cover" />
                      <div>
                        <h4 className="font-semibold text-gray-800">{item.name}</h4>
                        <p className="text-orange-500 font-bold">R$ {item.price.toFixed(2)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 bg-gray-100 rounded-lg p-1">
                      <button onClick={() => removeFromCart(item.id)} className="p-1 hover:bg-white rounded-md shadow-sm transition-all"><Minus size={14} /></button>
                      <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                      <button onClick={() => addToCart(item)} className="p-1 hover:bg-white rounded-md shadow-sm transition-all"><Plus size={14} /></button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-6 bg-gray-50 border-t">
              <div className="flex justify-between items-center mb-6">
                <span className="text-gray-500">Total</span>
                <span className="text-2xl font-bold text-gray-900">R$ {cartTotal.toFixed(2)}</span>
              </div>
              <button 
                onClick={handleCheckout}
                disabled={cart.length === 0}
                className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-gray-200"
              >
                Finalizar Pedido
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
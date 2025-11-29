export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'pizza' | 'burger' | 'drink' | 'dessert';
  image: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'completed';

export interface Order {
  id: string;
  customerName: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  createdAt: number; // timestamp
  estimatedReadyTime?: number; // timestamp
  notificationSent: boolean;
}

export interface UserNotification {
  id: string;
  message: string;
  read: boolean;
  timestamp: number;
  type: 'info' | 'success' | 'warning';
}

// Mock Menu Data com Imagens Reais e Textos em Português
export const MOCK_MENU: MenuItem[] = [
  {
    id: '1',
    name: 'Pizza Pepperoni Especial',
    description: 'Pepperoni duplo, queijo mussarela derretido e nosso molho de tomate artesanal.',
    price: 45.90,
    category: 'pizza',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '2',
    name: 'Mega Cheese Burger',
    description: 'Dois hambúrgueres de carne suculenta, cheddar duplo, alface, tomate e molho da casa.',
    price: 32.50,
    category: 'burger',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '3',
    name: 'Pizza Vegetariana',
    description: 'Pimentões frescos, cebola roxa, azeitonas pretas, cogumelos e manjericão.',
    price: 42.00,
    category: 'pizza',
    image: 'https://images.unsplash.com/photo-1574071318500-d0d972de8d84?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '4',
    name: 'Chicken Burger Crocante',
    description: 'Peito de frango empanado extra crocante, salada coleslaw e maionese picante.',
    price: 28.90,
    category: 'burger',
    image: 'https://images.unsplash.com/photo-1615297316943-4312b3696397?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '5',
    name: 'Coca Cola Zero',
    description: 'Refrigerante de cola sem açúcar, servido trincando de gelado com limão.',
    price: 6.50,
    category: 'drink',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '6',
    name: 'Limonada Suíça',
    description: 'Refrescante limonada feita na hora com hortelã e gelo.',
    price: 9.00,
    category: 'drink',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80'
  }
];
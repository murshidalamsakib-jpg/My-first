
import React, { useState, useEffect } from 'react';
import { Product, Order, SiteSettings, View } from './types';
import Navbar from './components/Navbar';
import StoreFront from './components/StoreFront';
import AdminPanel from './components/AdminPanel';
import Contact from './components/Contact';

const INITIAL_SETTINGS: SiteSettings = {
  siteName: "Elite Fashion",
  contactPhone: "01700-000000",
  contactEmail: "info@elitefashion.com",
  address: "Banani, Dhaka, Bangladesh"
};

const INITIAL_PRODUCTS: Product[] = [
  { id: '1', name: 'Premium Silk Saree', price: 4500, image: 'https://picsum.photos/seed/saree/400/500', description: 'Hand-woven luxury silk saree.', category: 'Women' },
  { id: '2', name: 'Formal Linen Shirt', price: 1800, image: 'https://picsum.photos/seed/shirt/400/500', description: 'Breathable formal wear for men.', category: 'Men' },
  { id: '3', name: 'Designer Leather Bag', price: 3200, image: 'https://picsum.photos/seed/bag/400/500', description: 'Genuine leather designer handbag.', category: 'Accessories' },
];

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [settings, setSettings] = useState<SiteSettings>(INITIAL_SETTINGS);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedProducts = localStorage.getItem('products');
    const savedOrders = localStorage.getItem('orders');
    const savedSettings = localStorage.getItem('settings');

    if (savedProducts) setProducts(JSON.parse(savedProducts));
    else setProducts(INITIAL_PRODUCTS);

    if (savedOrders) setOrders(JSON.parse(savedOrders));
    
    if (savedSettings) setSettings(JSON.parse(savedSettings));
  }, []);

  // Sync to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('settings', JSON.stringify(settings));
  }, [settings]);

  const handleAddProduct = (product: Product) => {
    setProducts(prev => [product, ...prev]);
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const handlePlaceOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
    alert("Order placed successfully!");
  };

  const handleUpdateSettings = (newSettings: SiteSettings) => {
    setSettings(newSettings);
    alert("Settings updated!");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar view={view} setView={setView} siteName={settings.siteName} />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        {view === 'home' && (
          <StoreFront 
            products={products.slice(0, 3)} 
            onPlaceOrder={handlePlaceOrder} 
            isHome={true}
            setView={setView}
          />
        )}
        {view === 'shop' && (
          <StoreFront 
            products={products} 
            onPlaceOrder={handlePlaceOrder} 
            isHome={false}
          />
        )}
        {view === 'admin' && (
          <AdminPanel 
            products={products}
            orders={orders}
            settings={settings}
            onAddProduct={handleAddProduct}
            onDeleteProduct={handleDeleteProduct}
            onUpdateSettings={handleUpdateSettings}
          />
        )}
        {view === 'contact' && <Contact settings={settings} />}
      </main>

      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xl font-bold mb-2">{settings.siteName}</p>
          <p className="text-gray-400">© 2024 All Rights Reserved. Designed for elegance.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;

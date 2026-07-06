'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Layout } from '@/components/layout/Layout';
import { Plus, Search } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

export default function ProductsPage() {
  const [search, setSearch] = useState('');
  const { data, isLoading } = useQuery({
    queryKey: ['products', search],
    queryFn: async () => {
      const res = await api.get(`/api/products?search=${search}`);
      return res.data;
    },
  });

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div><h1 className="text-3xl font-bold text-white">Products</h1><p className="text-zinc-400 mt-1">Manage your product catalog</p></div>
          <button className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"><Plus size={18} /> Add Product</button>
        </div>
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
            <input type="text" placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-red-600" />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {isLoading ? <p className="text-zinc-500">Loading...</p> :
           data?.data?.length === 0 ? <p className="text-zinc-500">No products found</p> :
           data?.data?.map((product: any) => (
            <div key={product.id} className="bg-zinc-900 rounded-lg border border-zinc-800 overflow-hidden hover:border-red-600/50 transition-colors">
              <div className="h-48 bg-zinc-950 flex items-center justify-center">
                {product.images?.length > 0 ? (
                  <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="text-zinc-600 text-4xl font-bold">{product.sku}</div>
                )}
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-red-500">{product.category}</span>
                  <span className="text-xs text-zinc-500">MOQ: {product.moq}</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-1">{product.name}</h3>
                <p className="text-sm text-zinc-500 mb-3">{product.sku}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-white">{formatCurrency(product.basePrice)}</span>
                  <span className="text-xs text-zinc-500">{product.productionTime} days</span>
                </div>
                {product.sizes?.length > 0 && (
                  <div className="mt-3 flex gap-1">
                    {product.sizes.map((size: string) => (
                      <span key={size} className="px-2 py-1 bg-zinc-800 rounded text-xs text-zinc-400">{size}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

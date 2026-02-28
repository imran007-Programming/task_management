import { useState, useEffect } from 'react';
import { apiRequest } from '../utils/config';
import { ListItemSkeleton } from './Skeleton';

interface Product {
  id: number;
  name: string;
  price: number;
  sales: number;
  category: string;
}

const ProductsView = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await apiRequest('/api/products');
      const data = await response.json();
      if (response.ok) setProducts(data);
    } catch (err) {
      console.error('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <div className="h-6 w-32 bg-slate-200 rounded mb-6 animate-pulse"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => <ListItemSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">All Products</h2>
      {products.length === 0 ? (
        <p className="text-gray-500">No products found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-[#f9fafb] p-6 rounded-xl border border-gray-100 hover:shadow-md transition">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-semibold text-gray-800">{product.name}</h3>
                <span className="px-3 py-1 text-xs font-medium rounded-full bg-indigo-100 text-indigo-800 capitalize">
                  {product.category}
                </span>
              </div>
              <p className="text-emerald-600 font-bold text-2xl mb-2">${product.price}</p>
              <p className="text-gray-600 text-sm">{product.sales} sales</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductsView;

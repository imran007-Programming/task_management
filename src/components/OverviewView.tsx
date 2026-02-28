import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { apiRequest } from '../utils/config';
import { getAvatar } from '../utils/avatars';
import { CardSkeleton, ChartSkeleton, UserCardSkeleton } from './Skeleton';

interface DashboardData {
  overview: {
    totalUsers: number;
    activeUsers: number;
    revenue: number;
    growth: number;
  };
  users: Array<{
    id: number;
    name: string;
    email: string;
    status: string;
    joinDate: string;
  }>;
  analytics: Array<{
    date: string;
    views: number;
    clicks: number;
    conversions: number;
  }>;
  products: Array<{
    id: number;
    name: string;
    price: number;
    sales: number;
    category: string;
  }>;
}

const COLORS = ['#185D3D', '#22c55e', '#84cc16', '#10b981'];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

const OverviewView = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await apiRequest('/api/dashboard');
      const result = await response.json();
      if (response.ok) setData(result);
    } catch (err) {
      console.error('Failed to fetch dashboard');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
          <CardSkeleton />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <ChartSkeleton />
          <ChartSkeleton />
          <ChartSkeleton />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-3">
            <UserCardSkeleton />
            <UserCardSkeleton />
            <UserCardSkeleton />
            <UserCardSkeleton />
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-3">
            <UserCardSkeleton />
            <UserCardSkeleton />
            <UserCardSkeleton />
            <UserCardSkeleton />
          </div>
        </div>
      </div>
    );
  }

  if (!data) return <div className="text-slate-500">No data available.</div>;

  const productData = data.products.map(p => ({ name: p.name, value: p.sales }));

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      <motion.div variants={container} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div variants={item} whileHover={{ scale: 1.05 }} className="bg-gradient-to-br from-[#185D3D] to-[#1a4d32] text-white p-6 rounded-2xl shadow-xl">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-white/20 rounded-xl">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <span className="text-xs bg-white/20 px-2 py-1 rounded-full">+12%</span>
          </div>
          <p className="text-sm opacity-90 mb-1">Total Users</p>
          <motion.p 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="text-3xl font-bold"
          >
            {data.overview.totalUsers.toLocaleString()}
          </motion.p>
        </motion.div>

        <motion.div variants={item} whileHover={{ scale: 1.05 }} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-green-100 rounded-xl">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Active</span>
          </div>
          <p className="text-sm text-slate-600 mb-1">Active Users</p>
          <p className="text-3xl font-bold text-[#185D3D]">{data.overview.activeUsers.toLocaleString()}</p>
        </motion.div>

        <motion.div variants={item} whileHover={{ scale: 1.05 }} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-yellow-100 rounded-xl">
              <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">+{data.overview.growth}%</span>
          </div>
          <p className="text-sm text-slate-600 mb-1">Revenue</p>
          <p className="text-3xl font-bold text-slate-800">${data.overview.revenue.toLocaleString()}</p>
        </motion.div>

        <motion.div variants={item} whileHover={{ scale: 1.05 }} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-green-100 rounded-xl">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Growth</span>
          </div>
          <p className="text-sm text-slate-600 mb-1">Growth Rate</p>
          <p className="text-3xl font-bold text-[#185D3D]">{data.overview.growth}%</p>
        </motion.div>
      </motion.div>

      <motion.div variants={container} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {[0, 1, 2].map((index) => (
          <motion.div key={index} variants={item} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            {index === 0 && (
              <>
                <h3 className="text-lg font-bold text-slate-800 mb-5">Views Trend</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={data.analytics}>
                    <defs>
                      <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#185D3D" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#185D3D" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="date" stroke="#64748b" fontSize={12} />
                    <YAxis stroke="#64748b" fontSize={12} />
                    <Tooltip />
                    <Area type="monotone" dataKey="views" stroke="#185D3D" fillOpacity={1} fill="url(#colorViews)" />
                  </AreaChart>
                </ResponsiveContainer>
              </>
            )}
            {index === 1 && (
              <>
                <h3 className="text-lg font-bold text-slate-800 mb-5">Conversions</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={data.analytics}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="date" stroke="#64748b" fontSize={12} />
                    <YAxis stroke="#64748b" fontSize={12} />
                    <Tooltip />
                    <Bar dataKey="conversions" fill="#1A5336" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </>
            )}
            {index === 2 && (
              <>
                <h3 className="text-lg font-bold text-slate-800 mb-5">Product Sales</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie data={productData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label>
                      {productData.map((entry, idx) => (
                        <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </>
            )}
          </motion.div>
        ))}
      </motion.div>

      <motion.div variants={container} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div variants={item} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-lg font-bold text-slate-800">Recent Users</h3>
            <button className="text-sm text-[#185D3D] hover:text-[#1a4d32] font-medium">View All →</button>
          </div>
          <div className="space-y-3">
            {data.users.slice(0, 4).map((user, idx) => (
              <motion.div 
                key={user.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ x: 5 }}
                className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition"
              >
                <div className="flex items-center gap-3">
                  <img 
                    src={getAvatar(user.id)} 
                    alt={user.name}
                    className="w-10 h-10 rounded-full object-cover border-2 border-slate-200"
                  />
                  <div>
                    <p className="font-semibold text-slate-800 text-sm">{user.name}</p>
                    <p className="text-xs text-slate-500">{user.email}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 text-xs font-medium rounded-full ${user.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-700'}`}>
                  {user.status}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={item} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex justify-between items-center mb-5">
            <h3 className="text-lg font-bold text-slate-800">Top Products</h3>
            <button className="text-sm text-[#185D3D] hover:text-[#1a4d32] font-medium">View All →</button>
          </div>
          <div className="space-y-3">
            {data.products.slice(0, 4).map((product, idx) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ x: 5 }}
                className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center text-white">
                    📦
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 text-sm">{product.name}</p>
                    <p className="text-xs text-slate-500">{product.sales} sales</p>
                  </div>
                </div>
                <p className="text-[#185D3D] font-bold">${product.price}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default OverviewView;

import { useState, useEffect } from 'react';
import { apiRequest } from '../utils/config';
import { getAvatar } from '../utils/avatars';
import { ListItemSkeleton } from './Skeleton';

interface User {
  id: number;
  name: string;
  email: string;
  status: string;
  joinDate: string;
}

const UsersView = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await apiRequest('/api/users');
      const data = await response.json();
      if (response.ok) setUsers(data);
    } catch (err) {
      console.error('Failed to fetch users');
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
      <h2 className="text-xl font-semibold text-gray-800 mb-6">All Users</h2>
      {users.length === 0 ? (
        <p className="text-gray-500">No users found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {users.map((user) => (
            <div key={user.id} className="bg-[#f9fafb] p-6 rounded-xl border border-gray-100 hover:shadow-md transition">
              <div className="flex items-center gap-3 mb-3">
                <img 
                  src={getAvatar(user.id)} 
                  alt={user.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-gray-200"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-800">{user.name}</h3>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${user.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                    {user.status}
                  </span>
                </div>
              </div>
              <p className="text-gray-600 text-sm mb-2">{user.email}</p>
              <p className="text-xs text-gray-400">Joined: {new Date(user.joinDate).toLocaleDateString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UsersView;

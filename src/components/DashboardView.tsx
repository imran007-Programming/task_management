interface Task {
  id: string;
  title: string;
  description: string;
  status: string;
  dueDate?: string;
}

interface DashboardViewProps {
  tasks: Task[];
  stats: { total: number; completed: number; pending: number; inProgress: number };
}

const DashboardView = ({ tasks, stats }: DashboardViewProps) => {
  const getStatusClass = (status: string) => {
    switch(status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-yellow-100 text-yellow-800';
      case 'pending': return 'bg-indigo-100 text-indigo-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 text-white p-6 rounded-2xl shadow-lg">
          <h3 className="text-sm uppercase opacity-80 mb-2">Total Tasks</h3>
          <p className="text-4xl font-bold">{stats.total}</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-sm uppercase text-gray-500 mb-2">Completed</h3>
          <p className="text-4xl font-bold text-emerald-600">{stats.completed}</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-sm uppercase text-gray-500 mb-2">In Progress</h3>
          <p className="text-4xl font-bold text-yellow-500">{stats.inProgress}</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-sm uppercase text-gray-500 mb-2">Pending</h3>
          <p className="text-4xl font-bold text-indigo-600">{stats.pending}</p>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Recent Tasks</h2>

        {tasks.length === 0 ? (
          <p className="text-gray-500">No tasks found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {tasks.slice(0, 6).map((task) => (
              <div key={task.id} className="bg-[#f9fafb] p-6 rounded-xl border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-semibold text-gray-800">{task.title}</h3>
                  <span className={`px-3 py-1 text-xs font-medium rounded-full capitalize ${getStatusClass(task.status)}`}>
                    {task.status}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-3 leading-relaxed">{task.description}</p>
                {task.dueDate && (
                  <p className="text-xs text-gray-400">Due: {new Date(task.dueDate).toLocaleDateString()}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardView;

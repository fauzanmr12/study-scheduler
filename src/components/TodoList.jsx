import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Plus, Check, Trash2, Circle } from 'lucide-react';

export default function TodoList() {
  const [tasks, setTasks] = useLocalStorage('study-scheduler-tasks', []);
  const [newTask, setNewTask] = useState('');

  const addTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }]);
    setNewTask('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className="glass-card p-6 h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white tracking-wide">Tugas Hari Ini</h2>
        <span className="text-sm font-medium bg-indigo-500/20 text-indigo-200 px-3 py-1 rounded-full border border-indigo-500/30">
          {completedCount}/{tasks.length} Selesai
        </span>
      </div>

      <form onSubmit={addTask} className="flex gap-3 mb-6">
        <input 
          type="text" 
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Apa yang ingin Anda kerjakan?" 
          className="glass-input flex-1"
        />
        <button type="submit" className="glass-button px-5">
          <Plus size={20} />
          <span className="hidden sm:inline">Tambah</span>
        </button>
      </form>

      <div className="flex-1 overflow-y-auto space-y-3 pr-2">
        {tasks.length === 0 ? (
          <div className="text-center py-10 text-slate-400">
            <p>Belum ada tugas.</p>
            <p className="text-sm mt-1">Tambahkan tugas baru untuk mulai produktif!</p>
          </div>
        ) : (
          tasks.map(task => (
            <div 
              key={task.id} 
              className={`group flex items-center justify-between p-4 rounded-xl border transition-all duration-300 ${
                task.completed 
                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-100/70' 
                  : 'bg-white/5 border-white/10 hover:border-indigo-400/30 hover:bg-white/10 text-slate-100'
              }`}
            >
              <div className="flex items-center gap-4 cursor-pointer flex-1" onClick={() => toggleTask(task.id)}>
                <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                  task.completed ? 'bg-emerald-500/20 text-emerald-400' : 'text-slate-400 group-hover:text-indigo-400'
                }`}>
                  {task.completed ? <Check size={16} /> : <Circle size={18} />}
                </div>
                <span className={`transition-all duration-300 ${task.completed ? 'line-through decoration-emerald-500/50' : ''}`}>
                  {task.text}
                </span>
              </div>
              <button 
                onClick={() => deleteTask(task.id)}
                className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-rose-400 p-2 transition-all"
                aria-label="Hapus tugas"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

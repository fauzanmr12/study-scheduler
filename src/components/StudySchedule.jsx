import { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Calendar, Clock, BookOpen, Plus, Trash2 } from 'lucide-react';

export default function StudySchedule() {
  const [schedules, setSchedules] = useLocalStorage('study-scheduler-schedules', []);
  const [showForm, setShowForm] = useState(false);
  
  const [formData, setFormData] = useState({
    subject: '',
    date: new Date().toISOString().split('T')[0],
    time: '19:00',
    duration: '60'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.subject.trim()) return;
    
    setSchedules([...schedules, { 
      id: Date.now(), 
      ...formData 
    }].sort((a, b) => new Date(`${a.date}T${a.time}`) - new Date(`${b.date}T${b.time}`)));
    
    setFormData({ ...formData, subject: '' });
    setShowForm(false);
  };

  const deleteSchedule = (id) => {
    setSchedules(schedules.filter(s => s.id !== id));
  };

  // Format date to locale string
  const formatDate = (dateStr) => {
    const options = { weekday: 'short', month: 'short', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString('id-ID', options);
  };

  return (
    <div className="glass-card p-6 h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white tracking-wide">Jadwal Belajar</h2>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="glass-button !py-1.5 !px-3 !rounded-lg text-sm"
        >
          {showForm ? 'Batal' : <><Plus size={16} /> Tambah</>}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-6 bg-slate-900/30 p-4 rounded-xl border border-white/5 space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
          <div>
            <label className="block text-xs text-slate-400 mb-1 font-medium uppercase tracking-wider">Materi / Subjek</label>
            <input 
              type="text" 
              required
              value={formData.subject}
              onChange={(e) => setFormData({...formData, subject: e.target.value})}
              placeholder="Contoh: Belajar React Hooks" 
              className="glass-input w-full !py-1.5 text-sm"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1 font-medium uppercase tracking-wider">Tanggal</label>
              <input 
                type="date" 
                required
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
                className="glass-input w-full !py-1.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1 font-medium uppercase tracking-wider">Waktu</label>
              <input 
                type="time" 
                required
                value={formData.time}
                onChange={(e) => setFormData({...formData, time: e.target.value})}
                className="glass-input w-full !py-1.5 text-sm"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-xs text-slate-400 mb-1 font-medium uppercase tracking-wider">Durasi (Menit)</label>
            <select 
              value={formData.duration}
              onChange={(e) => setFormData({...formData, duration: e.target.value})}
              className="glass-input w-full !py-1.5 text-sm [&>option]:bg-slate-800"
            >
              <option value="30">30 Menit</option>
              <option value="45">45 Menit</option>
              <option value="60">1 Jam</option>
              <option value="90">1.5 Jam</option>
              <option value="120">2 Jam</option>
            </select>
          </div>
          
          <button type="submit" className="glass-button w-full text-sm !py-2">
            Simpan Jadwal
          </button>
        </form>
      )}

      <div className="flex-1 overflow-y-auto space-y-3 pr-2">
        {schedules.length === 0 ? (
          <div className="text-center py-10 text-slate-400 flex flex-col items-center">
            <Calendar size={48} className="text-slate-600 mb-3 opacity-50" />
            <p>Jadwal masih kosong.</p>
            <p className="text-sm mt-1">Rencanakan waktu belajarmu sekarang!</p>
          </div>
        ) : (
          schedules.map((schedule) => {
            const isToday = schedule.date === new Date().toISOString().split('T')[0];
            
            return (
              <div 
                key={schedule.id} 
                className={`group relative p-4 rounded-xl border transition-all duration-300 overflow-hidden ${
                  isToday 
                    ? 'bg-indigo-500/10 border-indigo-500/30 hover:border-indigo-400/50 hover:bg-indigo-500/20' 
                    : 'bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/10'
                }`}
              >
                {isToday && (
                  <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500 rounded-l-xl"></div>
                )}
                
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-slate-100 flex items-center gap-2 text-lg">
                    <BookOpen size={18} className={isToday ? "text-indigo-400" : "text-slate-400"} />
                    {schedule.subject}
                  </h3>
                  <button 
                    onClick={() => deleteSchedule(schedule.id)}
                    className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-rose-400 transition-all p-1"
                    aria-label="Hapus jadwal"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                
                <div className="flex flex-wrap gap-4 text-sm text-slate-300">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={14} className="text-slate-400" />
                    <span className={isToday ? "text-indigo-300 font-medium" : ""}>
                      {isToday ? 'Hari Ini' : formatDate(schedule.date)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock size={14} className="text-slate-400" />
                    <span>{schedule.time} ({schedule.duration} mnt)</span>
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  );
}

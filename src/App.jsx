import TodoList from './components/TodoList';
import StudySchedule from './components/StudySchedule';
import { GraduationCap } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen py-8 px-4 sm:px-8 flex flex-col relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-fuchsia-500/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen"></div>

      <header className="max-w-6xl w-full mx-auto mb-10 z-10 flex flex-col items-center sm:items-start text-center sm:text-left">
        <div className="inline-flex items-center justify-center p-3 bg-indigo-500/10 rounded-2xl mb-4 border border-indigo-500/20 backdrop-blur-sm shadow-[0_0_30px_rgba(99,102,241,0.2)]">
          <GraduationCap size={40} className="text-indigo-400" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-white to-fuchsia-300 tracking-tight mb-2">
          Study Scheduler
        </h1>
        <p className="text-slate-400 text-lg max-w-xl">
          Atur tugas dan jadwal belajarmu dengan mudah, elegan, dan produktif.
        </p>
      </header>

      <main className="max-w-6xl w-full mx-auto z-10 flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 relative">
        <section className="h-[600px] flex flex-col relative group">
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/5 to-transparent rounded-2xl blur-xl transition-opacity opacity-0 group-hover:opacity-100 duration-500"></div>
          <TodoList />
        </section>
        
        <section className="h-[600px] flex flex-col relative group">
          <div className="absolute inset-0 bg-gradient-to-b from-fuchsia-500/5 to-transparent rounded-2xl blur-xl transition-opacity opacity-0 group-hover:opacity-100 duration-500"></div>
          <StudySchedule />
        </section>
      </main>
      
      <footer className="mt-12 text-center text-slate-500 text-sm z-10">
        <p>Built with React & Tailwind CSS • Glassmorphism UI</p>
      </footer>
    </div>
  );
}

export default App;

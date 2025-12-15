import React from 'react';
import { ModuleType, UserStats } from '../types';
import { Beaker, Book, ClipboardList, GraduationCap, BarChart2, Home } from 'lucide-react';

interface LayoutProps {
  currentModule: ModuleType;
  setModule: (m: ModuleType) => void;
  userStats: UserStats;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ currentModule, setModule, userStats, children }) => {
  const navItems = [
    { id: ModuleType.HOME, label: 'Beranda', icon: Home },
    { id: ModuleType.PRETEST, label: 'Pretest', icon: Beaker },
    { id: ModuleType.MATERI, label: 'Materi', icon: Book },
    { id: ModuleType.LKPD, label: 'LKPD', icon: ClipboardList },
    { id: ModuleType.QUIZ, label: 'Kuis', icon: GraduationCap },
    { id: ModuleType.LEADERBOARD, label: 'Peringkat', icon: BarChart2 },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200 fixed h-full z-10">
        <div className="p-6 border-b border-gray-100 flex items-center gap-2">
          <div className="bg-orange-600 p-2 rounded-lg text-white">
            <Beaker className="w-6 h-6" />
          </div>
          <span className="font-bold text-xl text-gray-800 tracking-tight">ThermoMaster</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setModule(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium
                ${currentModule === item.id 
                  ? 'bg-orange-50 text-orange-600 shadow-sm' 
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'}`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 m-4 bg-gray-50 rounded-xl border border-gray-100">
          <div className="text-xs text-gray-400 uppercase font-bold mb-2">Profil Siswa</div>
          <div className="font-semibold text-gray-800 truncate">{userStats.name}</div>
          <div className="text-xs text-orange-600 font-bold mt-1">Total Poin: {
            (userStats.pretestScore || 0) + (userStats.lkpdScore || 0) + (userStats.quizScore || 0)
          }</div>
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 flex justify-around p-2 pb-safe">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setModule(item.id)}
            className={`flex flex-col items-center p-2 rounded-lg ${currentModule === item.id ? 'text-orange-600' : 'text-gray-400'}`}
          >
            <item.icon className="w-6 h-6" />
            <span className="text-[10px] mt-1 font-medium">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-4 md:p-8 pb-24 md:pb-8 max-w-7xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
};

export default Layout;
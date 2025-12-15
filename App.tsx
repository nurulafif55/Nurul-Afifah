import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Pretest from './components/Pretest';
import Materials from './components/Materials';
import LKPD from './components/LKPD';
import Quiz from './components/Quiz';
import Leaderboard from './components/Leaderboard';
import { ModuleType, UserStats } from './types';
import { PlayCircle, Award, BookOpen } from 'lucide-react';

const App: React.FC = () => {
  const [currentModule, setCurrentModule] = useState<ModuleType>(ModuleType.HOME);
  const [userStats, setUserStats] = useState<UserStats>({
    name: "Siswa Tamu",
    pretestScore: null,
    lkpdScore: null,
    quizScore: null,
    totalScore: 0
  });

  // Load name if simulated login (simple prompt for demo)
  useEffect(() => {
    const name = localStorage.getItem('thermo_user_name');
    if (name) {
      setUserStats(prev => ({ ...prev, name }));
    } else {
      const input = prompt("Selamat datang di ThermoMaster! Masukkan nama Anda:", "Siswa Hebat");
      if (input) {
        localStorage.setItem('thermo_user_name', input);
        setUserStats(prev => ({ ...prev, name: input }));
      }
    }
  }, []);

  const updateScore = (type: 'pretest' | 'lkpd' | 'quiz', score: number) => {
    setUserStats(prev => {
      const newStats = { ...prev };
      if (type === 'pretest') newStats.pretestScore = score;
      if (type === 'lkpd') newStats.lkpdScore = score;
      if (type === 'quiz') newStats.quizScore = score;
      return newStats;
    });
    // Auto navigation could happen here, but better to let user choose or show success screen in component
  };

  const renderContent = () => {
    switch (currentModule) {
      case ModuleType.HOME:
        return (
          <div className="space-y-8 animate-fade-in">
             <div className="bg-orange-600 rounded-3xl p-10 text-white shadow-2xl relative overflow-hidden">
                <div className="relative z-10">
                  <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Selamat Datang, {userStats.name}!</h1>
                  <p className="text-orange-100 text-xl max-w-2xl">
                    Siap menaklukkan dunia Termokimia? Mulai perjalanan belajarmu sekarang dan jadilah ahli energi reaksi!
                  </p>
                  <button 
                    onClick={() => setCurrentModule(ModuleType.PRETEST)}
                    className="mt-8 bg-white text-orange-600 px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all flex items-center gap-2"
                  >
                    <PlayCircle className="w-5 h-5" /> Mulai Belajar
                  </button>
                </div>
                {/* Decoration */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3"></div>
             </div>

             <div className="grid md:grid-cols-3 gap-6">
                <div 
                  onClick={() => setCurrentModule(ModuleType.MATERI)}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-all group"
                >
                  <div className="bg-blue-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <BookOpen className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Materi Interaktif</h3>
                  <p className="text-gray-500 text-sm">Pelajari konsep Termokimia dengan visual menarik dan asisten AI.</p>
                </div>

                <div 
                  onClick={() => setCurrentModule(ModuleType.QUIZ)}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-all group"
                >
                  <div className="bg-purple-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Award className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Tantangan Kuis</h3>
                  <p className="text-gray-500 text-sm">Uji pemahamanmu dan raih peringkat tertinggi di kelas.</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                  <h3 className="font-bold text-gray-400 text-xs uppercase tracking-wider mb-4">Progress Anda</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Pretest</span>
                      <span className={`font-bold ${userStats.pretestScore !== null ? 'text-green-600' : 'text-gray-300'}`}>
                        {userStats.pretestScore !== null ? userStats.pretestScore : '-'}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">LKPD</span>
                      <span className={`font-bold ${userStats.lkpdScore !== null ? 'text-green-600' : 'text-gray-300'}`}>
                        {userStats.lkpdScore !== null ? Math.round(userStats.lkpdScore) : '-'}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Kuis</span>
                      <span className={`font-bold ${userStats.quizScore !== null ? 'text-green-600' : 'text-gray-300'}`}>
                        {userStats.quizScore !== null ? userStats.quizScore : '-'}
                      </span>
                    </div>
                  </div>
                </div>
             </div>
          </div>
        );
      case ModuleType.PRETEST:
        return <Pretest onComplete={(score) => updateScore('pretest', score)} />;
      case ModuleType.MATERI:
        return <Materials />;
      case ModuleType.LKPD:
        return <LKPD onComplete={(score) => updateScore('lkpd', score)} />;
      case ModuleType.QUIZ:
        return <Quiz onComplete={(score) => updateScore('quiz', score)} />;
      case ModuleType.LEADERBOARD:
        return <Leaderboard currentUser={userStats} />;
      default:
        return <div>Modul tidak ditemukan</div>;
    }
  };

  return (
    <Layout currentModule={currentModule} setModule={setCurrentModule} userStats={userStats}>
      {renderContent()}
    </Layout>
  );
};

export default App;
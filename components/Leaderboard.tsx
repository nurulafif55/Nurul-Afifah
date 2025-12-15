import React from 'react';
import { UserStats, LeaderboardEntry } from '../types';
import { Trophy, Medal, User } from 'lucide-react';

interface LeaderboardProps {
  currentUser: UserStats;
}

const Leaderboard: React.FC<LeaderboardProps> = ({ currentUser }) => {
  // Simulate mock data mixed with current user
  const mockData: LeaderboardEntry[] = [
    { rank: 1, name: "Siti Nurhaliza", score: 285, avatar: "https://picsum.photos/200/200?random=1" },
    { rank: 2, name: "Budi Santoso", score: 270, avatar: "https://picsum.photos/200/200?random=2" },
    { rank: 3, name: "Andi Wijaya", score: 250, avatar: "https://picsum.photos/200/200?random=3" },
    { rank: 4, name: "Dewi Lestari", score: 230, avatar: "https://picsum.photos/200/200?random=4" },
  ];

  // Calculate current user total
  const userTotal = (currentUser.pretestScore || 0) + (currentUser.lkpdScore || 0) + (currentUser.quizScore || 0);
  
  const userEntry: LeaderboardEntry = {
    rank: 0,
    name: currentUser.name,
    score: userTotal,
    avatar: "https://picsum.photos/200/200?random=99"
  };

  // Combine and sort
  let allEntries = [...mockData, userEntry];
  // Remove duplicate if user is already in mock (unlikely here but good practice)
  allEntries = allEntries.filter((v,i,a)=>a.findIndex(t=>(t.name === v.name))===i); 
  
  allEntries.sort((a, b) => b.score - a.score);
  
  // Re-assign ranks
  allEntries = allEntries.map((e, idx) => ({ ...e, rank: idx + 1 }));

  return (
    <div className="max-w-xl mx-auto">
      <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl p-6 text-white text-center shadow-lg mb-8">
        <Trophy className="w-16 h-16 mx-auto mb-2 text-yellow-100" />
        <h2 className="text-2xl font-bold">Papan Peringkat Kelas</h2>
        <p className="opacity-90">Termokimia Season 1</p>
      </div>

      <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
        {allEntries.map((entry) => (
          <div 
            key={entry.rank} 
            className={`flex items-center p-4 border-b border-gray-50 last:border-0 ${entry.name === currentUser.name ? 'bg-orange-50' : 'hover:bg-gray-50'}`}
          >
            <div className="w-12 text-center font-bold text-gray-400 text-lg">
              {entry.rank === 1 ? <Medal className="w-6 h-6 mx-auto text-yellow-500" /> : 
               entry.rank === 2 ? <Medal className="w-6 h-6 mx-auto text-gray-400" /> :
               entry.rank === 3 ? <Medal className="w-6 h-6 mx-auto text-orange-700" /> :
               `#${entry.rank}`}
            </div>
            <div className="mx-4">
               <img src={entry.avatar} alt="avatar" className="w-10 h-10 rounded-full border-2 border-white shadow-sm" />
            </div>
            <div className="flex-1">
              <h3 className={`font-bold ${entry.name === currentUser.name ? 'text-orange-700' : 'text-gray-700'}`}>
                {entry.name} {entry.name === currentUser.name && "(Anda)"}
              </h3>
            </div>
            <div className="font-mono font-bold text-lg text-gray-800">
              {entry.score} <span className="text-xs text-gray-400 font-sans">pts</span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 text-center text-sm text-gray-500">
        Poin dihitung dari akumulasi Pretest + LKPD + Kuis
      </div>
    </div>
  );
};

export default Leaderboard;
import React, { useState, useEffect } from 'react';
import { generateQuizQuestions } from '../services/geminiService';
import { Question } from '../types';
import { Loader2, Timer, Award } from 'lucide-react';

interface QuizProps {
  onComplete: (score: number) => void;
}

const Quiz: React.FC<QuizProps> = ({ onComplete }) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes total
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const init = async () => {
      // Generate harder questions for the final quiz
      const qs = await generateQuizQuestions("Termokimia (Hukum Hess, Energi Ikatan, Kalorimetri) Tingkat Lanjut", 10);
      setQuestions(qs);
      setLoading(false);
    };
    init();
  }, []);

  useEffect(() => {
    if (!loading && !finished && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && !finished) {
      handleFinish(score);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, finished, timeLeft]);

  const handleAnswer = (optionIdx: number) => {
    let newScore = score;
    if (optionIdx === questions[currentIdx].correctAnswer) {
      newScore += 10; // 10 questions * 10 = 100
      setScore(newScore);
    }

    if (currentIdx < questions.length - 1) {
      setCurrentIdx(c => c + 1);
    } else {
      handleFinish(newScore);
    }
  };

  const handleFinish = (finalScore: number) => {
    setFinished(true);
    onComplete(finalScore);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-64 text-orange-600">
      <Loader2 className="w-10 h-10 animate-spin mb-4" />
      <p>Menyiapkan Kuis Kompetitif...</p>
    </div>
  );

  if (finished) return (
    <div className="max-w-md mx-auto text-center bg-white p-10 rounded-2xl shadow-xl border-t-8 border-orange-500">
      <Award className="w-20 h-20 mx-auto text-orange-500 mb-6" />
      <h2 className="text-3xl font-bold text-gray-800 mb-2">Kuis Selesai!</h2>
      <p className="text-gray-500 mb-8">Skor Anda telah direkap ke papan peringkat.</p>
      
      <div className="relative inline-block">
        <div className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">
          {score}
        </div>
        <div className="text-sm font-bold text-gray-400 mt-2">TOTAL POIN</div>
      </div>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div className="bg-white px-4 py-2 rounded-lg shadow-sm font-bold text-gray-700 border border-gray-100">
          Soal {currentIdx + 1}/{questions.length}
        </div>
        <div className={`flex items-center gap-2 px-4 py-2 rounded-lg font-mono font-bold ${timeLeft < 60 ? 'bg-red-100 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
          <Timer className="w-5 h-5" />
          {formatTime(timeLeft)}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">
        <div className="p-8">
          <h3 className="text-xl font-medium text-gray-800 mb-8">
            {questions[currentIdx].question}
          </h3>
          <div className="grid grid-cols-1 gap-4">
            {questions[currentIdx].options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(idx)}
                className="text-left p-4 rounded-xl border-2 border-gray-100 hover:border-orange-400 hover:bg-orange-50 transition-all font-medium text-gray-600 hover:text-orange-900 group"
              >
                <span className="inline-block w-8 font-bold text-gray-400 group-hover:text-orange-500">{String.fromCharCode(65 + idx)}.</span>
                {opt}
              </button>
            ))}
          </div>
        </div>
        <div className="bg-gray-50 h-2 w-full">
          <div 
            className="h-full bg-orange-500 transition-all duration-300" 
            style={{width: `${((currentIdx + 1) / questions.length) * 100}%`}}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
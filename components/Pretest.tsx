import React, { useState, useEffect } from 'react';
import { generateQuizQuestions } from '../services/geminiService';
import { Question } from '../types';
import { Loader2, CheckCircle, XCircle, ArrowRight } from 'lucide-react';

interface PretestProps {
  onComplete: (score: number) => void;
}

const Pretest: React.FC<PretestProps> = ({ onComplete }) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);

  useEffect(() => {
    const loadQuestions = async () => {
      // Prompt specifically for basic concepts required for Thermochemistry
      const qs = await generateQuizQuestions("Konsep Dasar Kimia (Reaksi, Energi, Stoikiometri) untuk persiapan Termokimia", 5);
      setQuestions(qs);
      setLoading(false);
    };
    loadQuestions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAnswer = (optionIdx: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentIdx] = optionIdx;
    setSelectedAnswers(newAnswers);

    if (optionIdx === questions[currentIdx].correctAnswer) {
      setScore(s => s + 20); // 5 questions, total 100
    }

    if (currentIdx < questions.length - 1) {
      setTimeout(() => setCurrentIdx(c => c + 1), 500);
    } else {
      setShowResult(true);
      // Wait a bit to show UI then finalize
      setTimeout(() => {
         const finalScore = (score + (optionIdx === questions[currentIdx].correctAnswer ? 20 : 0)); 
         // We pass the calculation directly to avoid stale state issues in the callback if using 'score' directly immediately
      }, 1000);
    }
  };

  const finishPretest = () => {
     onComplete(score);
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-orange-600">
        <Loader2 className="w-10 h-10 animate-spin mb-4" />
        <p>Sedang menyiapkan soal diagnostik...</p>
      </div>
    );
  }

  if (showResult) {
    return (
      <div className="text-center p-8 bg-white rounded-xl shadow-lg border border-orange-100 max-w-lg mx-auto mt-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Hasil Diagnostik</h2>
        <div className="text-6xl font-black text-orange-500 mb-6">{score}</div>
        <p className="text-gray-600 mb-8">
          {score >= 80 ? "Hebat! Anda siap mendalami Termokimia." : "Tetap semangat! Mari pelajari materi dasar di modul Materi."}
        </p>
        <button 
          onClick={finishPretest}
          className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-8 rounded-full transition-all flex items-center justify-center mx-auto gap-2"
        >
          Lanjut ke Materi <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    );
  }

  const question = questions[currentIdx];

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="mb-6 flex justify-between items-center text-sm font-medium text-gray-500">
        <span>Soal {currentIdx + 1} dari {questions.length}</span>
        <span>Progress: {Math.round(((currentIdx) / questions.length) * 100)}%</span>
      </div>
      
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        <div className="p-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-6 leading-relaxed">
            {question.question}
          </h3>
          
          <div className="space-y-3">
            {question.options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(idx)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center justify-between group
                  ${selectedAnswers[currentIdx] === idx 
                    ? 'border-orange-500 bg-orange-50 text-orange-700' 
                    : 'border-gray-100 hover:border-orange-200 hover:bg-gray-50'}`}
              >
                <span className="flex items-center gap-3">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold 
                    ${selectedAnswers[currentIdx] === idx ? 'bg-orange-500 text-white' : 'bg-gray-100 text-gray-500'}`}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  {opt}
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className="bg-gray-50 px-8 py-4 text-xs text-gray-400 text-center">
          Pilih jawaban yang paling tepat
        </div>
      </div>
    </div>
  );
};

export default Pretest;
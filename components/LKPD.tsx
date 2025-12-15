import React, { useState } from 'react';
import { gradeLKPDAnswer } from '../services/geminiService';
import { LKPDQuestion, LKPDResponse } from '../types';
import { PenTool, Save, CheckCircle2, AlertCircle } from 'lucide-react';

interface LKPDProps {
  onComplete: (score: number) => void;
}

// Hardcoded questions simulating a teacher's input
const TEACHER_QUESTIONS: LKPDQuestion[] = [
  { id: 1, question: "Jelaskan perbedaan mendasar antara sistem dan lingkungan dalam termokimia, berikan contoh sederhana!", maxScore: 50 },
  { id: 2, question: "Mengapa pada reaksi endoterm wadah reaksi terasa dingin? Jelaskan hubungannya dengan perpindahan kalor!", maxScore: 50 }
];

const LKPD: React.FC<LKPDProps> = ({ onComplete }) => {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [results, setResults] = useState<Record<number, LKPDResponse>>({});
  const [loading, setLoading] = useState<Record<number, boolean>>({});
  const [isFinalized, setIsFinalized] = useState(false);

  const handleGrade = async (qId: number) => {
    if (!answers[qId]?.trim()) return;
    
    setLoading(prev => ({ ...prev, [qId]: true }));
    const questionText = TEACHER_QUESTIONS.find(q => q.id === qId)?.question || "";
    const grading = await gradeLKPDAnswer(questionText, answers[qId]);
    
    setResults(prev => ({
      ...prev,
      [qId]: {
        questionId: qId,
        studentAnswer: answers[qId],
        score: (grading.score / 100) * (TEACHER_QUESTIONS.find(q => q.id === qId)?.maxScore || 50),
        feedback: grading.feedback
      }
    }));
    setLoading(prev => ({ ...prev, [qId]: false }));
  };

  const calculateTotal = () => {
    const total = (Object.values(results) as LKPDResponse[]).reduce((acc, curr) => acc + (curr.score || 0), 0);
    onComplete(total);
    setIsFinalized(true);
  };

  if (isFinalized) {
    const totalScore = (Object.values(results) as LKPDResponse[]).reduce((acc, curr) => acc + (curr.score || 0), 0);
    return (
      <div className="max-w-2xl mx-auto text-center p-8 bg-white rounded-2xl shadow-lg border-2 border-green-100">
        <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-800">LKPD Selesai!</h2>
        <p className="text-gray-600 mb-6">Jawaban Anda telah diperiksa oleh sistem cerdas.</p>
        <div className="text-5xl font-black text-green-600 mb-2">{totalScore} <span className="text-xl text-gray-400 font-medium">/ 100</span></div>
        <div className="text-sm text-gray-500">Skor total tersimpan.</div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-orange-500 mb-8 flex items-start gap-4">
        <div className="bg-orange-100 p-2 rounded-lg">
          <PenTool className="w-6 h-6 text-orange-600" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-800">Lembar Kerja Peserta Didik (LKPD)</h2>
          <p className="text-gray-600 text-sm mt-1">
            Jawablah pertanyaan uraian berikut. Sistem AI akan memberikan penilaian dan umpan balik otomatis berdasarkan ketepatan konsep Anda.
          </p>
        </div>
      </div>

      <div className="space-y-8">
        {TEACHER_QUESTIONS.map((q) => (
          <div key={q.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <span className="font-bold text-gray-700">Soal {q.id}</span>
              <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded font-medium">Max Score: {q.maxScore}</span>
            </div>
            
            <div className="p-6">
              <p className="text-lg text-gray-800 mb-4 font-medium">{q.question}</p>
              
              {!results[q.id] ? (
                <div className="space-y-4">
                  <textarea
                    className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-300 focus:border-orange-500 transition-all outline-none text-gray-700 min-h-[120px]"
                    placeholder="Tulis jawaban Anda di sini..."
                    value={answers[q.id] || ''}
                    onChange={(e) => setAnswers(prev => ({...prev, [q.id]: e.target.value}))}
                  />
                  <button
                    onClick={() => handleGrade(q.id)}
                    disabled={loading[q.id] || !answers[q.id]}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ml-auto"
                  >
                    {loading[q.id] ? "Menilai..." : "Kirim & Nilai"}
                  </button>
                </div>
              ) : (
                <div className="bg-green-50 rounded-xl p-5 border border-green-100 animate-fade-in">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-bold text-green-800 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5" /> Hasil Penilaian
                    </h4>
                    <span className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm font-bold">
                      {results[q.id].score} / {q.maxScore}
                    </span>
                  </div>
                  <div className="text-sm text-gray-700 mb-2">
                    <span className="font-semibold">Jawaban Anda:</span> <span className="italic">"{results[q.id].studentAnswer}"</span>
                  </div>
                  <div className="text-sm bg-white p-3 rounded-lg border border-green-100 text-green-700">
                    <span className="font-semibold">Feedback Guru AI:</span> {results[q.id].feedback}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {Object.keys(results).length === TEACHER_QUESTIONS.length && (
        <div className="mt-8 flex justify-center">
          <button
            onClick={calculateTotal}
            className="bg-orange-600 hover:bg-orange-700 text-white text-lg font-bold py-4 px-10 rounded-full shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-1 flex items-center gap-2"
          >
            <Save className="w-5 h-5" /> Simpan Semua Nilai
          </button>
        </div>
      )}
    </div>
  );
};

export default LKPD;
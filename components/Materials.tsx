import React, { useState } from 'react';
import { BookOpen, Flame, Snowflake, Atom, MessageCircle, X, Send } from 'lucide-react';
import { chatWithTutor } from '../services/geminiService';

const Materials: React.FC = () => {
  const [chatOpen, setChatOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'bot', text: string}[]>([
    {role: 'bot', text: 'Halo! Saya asisten AI Termokimia. Ada yang ingin ditanyakan tentang materi ini?'}
  ]);
  const [sending, setSending] = useState(false);

  const handleSend = async () => {
    if (!query.trim()) return;
    const userText = query;
    setQuery('');
    setChatHistory(prev => [...prev, {role: 'user', text: userText}]);
    setSending(true);

    const response = await chatWithTutor(userText);
    setChatHistory(prev => [...prev, {role: 'bot', text: response}]);
    setSending(false);
  };

  return (
    <div className="relative min-h-screen pb-20">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl p-8 text-white shadow-lg">
          <h1 className="text-3xl font-bold mb-4 flex items-center gap-3">
            <Flame className="w-8 h-8" />
            Termokimia
          </h1>
          <p className="text-orange-50 text-lg">
            Cabang ilmu kimia yang mempelajari perubahan kalor atau energi yang menyertai reaksi kimia.
          </p>
        </div>

        {/* Core Concepts */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="bg-red-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Flame className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Reaksi Eksoterm</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              Reaksi yang melepaskan kalor dari sistem ke lingkungan. Suhu lingkungan meningkat.
              <br/><br/>
              <strong>Ciri-ciri:</strong> ΔH bernilai negatif (-), Entalpi produk &lt; Entalpi reaktan.
            </p>
            <div className="bg-gray-100 p-3 rounded text-xs text-gray-500 font-mono">
              Contoh: Pembakaran kayu, Respirasi
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Snowflake className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Reaksi Endoterm</h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              Reaksi yang menyerap kalor dari lingkungan ke sistem. Suhu lingkungan menurun.
              <br/><br/>
              <strong>Ciri-ciri:</strong> ΔH bernilai positif (+), Entalpi produk &gt; Entalpi reaktan.
            </p>
            <div className="bg-gray-100 p-3 rounded text-xs text-gray-500 font-mono">
              Contoh: Es mencair, Fotosintesis
            </div>
          </div>
        </div>

        {/* Detailed Content */}
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <Atom className="w-6 h-6 text-orange-500" />
            <h2 className="text-2xl font-bold text-gray-800">Perubahan Entalpi (ΔH)</h2>
          </div>
          <div className="prose text-gray-600 max-w-none">
            <p>
              Entalpi adalah jumlah energi yang dimiliki sistem pada tekanan tetap. Perubahan entalpi (ΔH) dapat dihitung dengan rumus:
            </p>
            <div className="bg-orange-50 border-l-4 border-orange-500 p-4 my-4">
              <p className="font-bold text-orange-800 text-lg">ΔH = H<sub>produk</sub> - H<sub>reaktan</sub></p>
            </div>
            <p>
              Penentuan perubahan entalpi dapat dilakukan melalui beberapa cara:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li><strong>Kalorimetri:</strong> Menggunakan alat kalorimeter (q = mcΔT).</li>
              <li><strong>Hukum Hess:</strong> Kalor reaksi tidak bergantung pada jalannya reaksi, hanya pada keadaan awal dan akhir.</li>
              <li><strong>Data Energi Ikatan:</strong> ΔH = Σ Energi pemutusan - Σ Energi pembentukan.</li>
              <li><strong>Data Entalpi Pembentukan Standar (ΔHf°).</strong></li>
            </ul>
          </div>
        </div>
      </div>

      {/* AI Chat Floating Button */}
      <div className="fixed bottom-6 right-6 z-50">
        {!chatOpen && (
          <button 
            onClick={() => setChatOpen(true)}
            className="bg-orange-600 hover:bg-orange-700 text-white p-4 rounded-full shadow-2xl transition-transform hover:scale-110 flex items-center gap-2"
          >
            <MessageCircle className="w-6 h-6" />
            <span className="font-semibold hidden md:block">Tanya Guru AI</span>
          </button>
        )}

        {chatOpen && (
          <div className="bg-white rounded-2xl shadow-2xl w-80 md:w-96 flex flex-col border border-gray-200 overflow-hidden" style={{height: '500px'}}>
            <div className="bg-orange-600 p-4 flex justify-between items-center text-white">
              <h3 className="font-bold flex items-center gap-2">
                <MessageCircle className="w-5 h-5" /> Guru AI
              </h3>
              <button onClick={() => setChatOpen(false)} className="hover:bg-orange-700 p-1 rounded">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 p-4 overflow-y-auto bg-gray-50 space-y-3">
              {chatHistory.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-xl text-sm ${
                    msg.role === 'user' 
                      ? 'bg-orange-100 text-orange-800 rounded-tr-none' 
                      : 'bg-white border border-gray-200 text-gray-700 rounded-tl-none shadow-sm'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {sending && <div className="text-xs text-gray-400 italic ml-2">Mengetik...</div>}
            </div>

            <div className="p-3 bg-white border-t border-gray-100">
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Tanya tentang entalpi..."
                  className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300"
                />
                <button 
                  onClick={handleSend}
                  disabled={sending}
                  className="bg-orange-600 text-white p-2 rounded-full hover:bg-orange-700 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Materials;
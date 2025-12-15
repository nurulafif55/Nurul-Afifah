import { GoogleGenAI, Type } from "@google/genai";

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Model constants
const MODEL_NAME = 'gemini-2.5-flash';

export const generateQuizQuestions = async (topic: string, count: number): Promise<any[]> => {
  try {
    const prompt = `Buatkan ${count} soal pilihan ganda tentang ${topic} untuk siswa SMA kimia.
    Format JSON:
    [
      {
        "id": 1,
        "question": "Pertanyaan...",
        "options": ["A", "B", "C", "D"],
        "correctAnswer": 0, // index of correct option
        "explanation": "Penjelasan singkat..."
      }
    ]
    Pastikan soal bervariasi tingkat kesulitannya (LOTS hingga HOTS).`;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.NUMBER },
              question: { type: Type.STRING },
              options: { type: Type.ARRAY, items: { type: Type.STRING } },
              correctAnswer: { type: Type.NUMBER },
              explanation: { type: Type.STRING },
            },
            propertyOrdering: ["id", "question", "options", "correctAnswer", "explanation"]
          }
        }
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Error generating quiz:", error);
    return [];
  }
};

export const gradeLKPDAnswer = async (question: string, answer: string): Promise<{ score: number; feedback: string }> => {
  try {
    const prompt = `Anda adalah guru kimia yang teliti. Nilai jawaban siswa berikut untuk pertanyaan: "${question}".
    Jawaban siswa: "${answer}".
    
    Berikan skor dari 0-100 (integer) dan umpan balik konstruktif dalam bahasa Indonesia.
    Jika jawaban kosong atau sangat tidak relevan, beri nilai 0.
    
    Format JSON: { "score": 85, "feedback": "Penjelasan bagus, namun..." }`;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER },
            feedback: { type: Type.STRING }
          }
        }
      }
    });

    return JSON.parse(response.text || '{"score": 0, "feedback": "Error parsing AI response."}');
  } catch (error) {
    console.error("Error grading LKPD:", error);
    return { score: 0, feedback: "Maaf, terjadi kesalahan saat menilai jawaban Anda." };
  }
};

export const chatWithTutor = async (query: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: MODEL_NAME,
            contents: `Jawab pertanyaan siswa tentang Termokimia berikut dengan singkat, jelas, dan menarik. Gunakan analogi jika perlu. Pertanyaan: ${query}`
        });
        return response.text || "Maaf, saya tidak bisa menjawab saat ini.";
    } catch (e) {
        return "Terjadi kesalahan koneksi.";
    }
}

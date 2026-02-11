
import React, { useState, useEffect } from 'react';
import { GeminiService } from '../services/geminiService';
import { VisualDNA, GenerationRequest, HistoricalImage, AIConfig } from '../types';
import { Language, translations } from '../translations';

interface Props {
  lang: Language;
  onSaveToHistory: (item: HistoricalImage) => void;
  history: HistoricalImage[];
  aiConfig: AIConfig;
}

const GenerationView: React.FC<Props> = ({ lang, onSaveToHistory, history, aiConfig }) => {
  const t = translations[lang].generator;
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<string[]>([]);
  const [selectedResultIndex, setSelectedResultIndex] = useState<number | null>(null);

  const [currentDNA, setCurrentDNA] = useState<VisualDNA>({
    cameraAngle: "Low-angle eye-level mix",
    lightingType: "Cinematic high-contrast rim lighting",
    composition: "Dynamic rule of thirds",
    colorPalette: ["#0a0a0a", "#6366f1", "#ffffff"],
    depthOfField: "Shallow bokeh background",
    advertisingStyle: "Luxury high-fashion lifestyle",
    emotionalMood: "Sophisticated and empowering",
    structuralElements: ["Diagonal leading lines"]
  });

  const [formData, setFormData] = useState({
    targetProduct: 'Vegan Leather Tech Backpack',
    targetPerson: 'Modern tech entrepreneur in urban setting',
    targetBrand: 'Minimalist Future-Proof Brand',
    additionalInstructions: 'Add subtle neon reflections on the surfaces.',
    imageSize: '1K' as '1K' | '2K' | '4K'
  });

  const generate = async (isBatch: boolean = false) => {
    setLoading(true);
    try {
      // Correct: GeminiService constructor takes no arguments
      const gemini = new GeminiService();
      
      const request: GenerationRequest = { 
        dna: currentDNA, 
        ...formData, 
        level: aiConfig.selectedLevel // Corrected: use selectedLevel from AIConfig
      };
      
      const count = isBatch ? 3 : 1;
      const promises = Array.from({ length: count }).map(() => gemini.generateClonedImage(request));
      
      const imageUrls = await Promise.all(promises);
      setResults(imageUrls);
      if (imageUrls.length === 1) setSelectedResultIndex(0);
    } catch (error: any) {
      alert("Falha na geração: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveToHistory = (url: string) => {
    // Define costs using standard level keys
    const costs: Record<string, number> = { 'flash': 1, 'pro': 5, 'ultra': 12, 'smart': 3 };
    onSaveToHistory({
      id: Math.random().toString(36).substr(2, 9),
      url,
      dna: currentDNA,
      request: { ...formData, level: aiConfig.selectedLevel }, // Ensure request object includes level
      isFavorite: false,
      timestamp: Date.now(),
      costInCredits: costs[aiConfig.selectedLevel] || 1
    });
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold mb-2">{t.title}</h2>
          <p className="text-gray-400">{t.subtitle}</p>
        </div>
        <div className="flex gap-3">
          <div className="px-4 py-2 bg-indigo-600/10 text-indigo-400 rounded-full text-xs font-black border border-indigo-600/20 uppercase">
            Level: {aiConfig.selectedLevel}
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-card p-6 rounded-3xl space-y-4">
             {/* Form controls here */}
             <div className="space-y-3 pt-4">
              <button onClick={() => generate(false)} disabled={loading} className="w-full py-4 rounded-2xl font-bold bg-gray-800 hover:bg-gray-700 text-white transition-all">
                {loading && results.length === 1 ? 'Gerando...' : t.generateBtn}
              </button>
              <button onClick={() => generate(true)} disabled={loading} className="w-full py-4 rounded-2xl font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-xl shadow-indigo-600/20 transition-all">
                {loading && results.length > 1 ? 'Processando Trio...' : t.generateBatchBtn}
              </button>
            </div>
          </div>
        </div>
        
        {/* Results area */}
        <div className="lg:col-span-8">
           <div className="glass-card rounded-[2rem] min-h-[500px] flex items-center justify-center relative overflow-hidden">
             {loading ? (
               <div className="flex flex-col items-center gap-4">
                 <div className="w-16 h-16 border-4 border-indigo-600/20 border-t-indigo-500 rounded-full animate-spin"></div>
                 <p className="font-black text-indigo-400 animate-pulse uppercase tracking-widest text-xs">Sintonizando Modelos Híbridos...</p>
               </div>
             ) : results.length > 0 ? (
                <div className="w-full p-4 space-y-4">
                   {results.length > 1 && selectedResultIndex === null ? (
                     <div className="grid grid-cols-3 gap-4">
                        {results.map((url, i) => (
                          <img key={i} src={url} onClick={() => setSelectedResultIndex(i)} className="cursor-pointer rounded-2xl hover:scale-105 transition-all" alt={`Result ${i}`} />
                        ))}
                     </div>
                   ) : (
                     <div className="relative">
                        <img src={results[selectedResultIndex || 0]} className="w-full rounded-2xl" alt="Selected Result" />
                        <button onClick={() => handleSaveToHistory(results[selectedResultIndex || 0])} className="mt-4 w-full py-4 bg-emerald-600 rounded-2xl font-black uppercase tracking-widest">Favoritar e Salvar</button>
                     </div>
                   )}
                </div>
             ) : (
               <div className="text-center opacity-20">
                 <p className="text-6xl mb-4">✨</p>
                 <p className="font-bold uppercase tracking-widest">Pronto para Sintetizar</p>
               </div>
             )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default GenerationView;

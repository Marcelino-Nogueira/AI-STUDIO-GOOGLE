
import React, { useState } from 'react';
import { GeminiService, fileToBase64 } from '../services/geminiService';
import { VisualDNA, AIConfig } from '../types';
import { Language, translations } from '../translations';

interface Props {
  lang: Language;
  aiConfig: AIConfig;
}

const VisualAnalysisView: React.FC<Props> = ({ lang, aiConfig }) => {
  const t = translations[lang].analysis;
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [dna, setDna] = useState<VisualDNA | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      setFile(selected);
      try {
        const base64 = await fileToBase64(selected);
        setPreview(`data:image/jpeg;base64,${base64}`);
      } catch (err) {
        console.error("Error reading file", err);
      }
      setDna(null);
    }
  };

  const analyze = async () => {
    if (!file) return;
    setLoading(true);
    try {
      // Correcting GeminiService initialization to remove forbidden API Key parameter
      const gemini = new GeminiService();
      const base64 = await fileToBase64(file);
      // Correcting extractVisualDNA call to match expected single argument
      const result = await gemini.extractVisualDNA(base64);
      setDna(result);
    } catch (error) {
      console.error(error);
      alert('Failed to extract DNA.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold mb-2">{t.title}</h2>
          <p className="text-gray-400">{t.subtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className={`relative h-96 rounded-3xl border-2 border-dashed transition-all flex flex-col items-center justify-center p-6 ${preview ? 'border-indigo-600/50' : 'border-gray-800 hover:border-gray-600'}`}>
            {preview ? (
              <>
                <img src={preview} alt="Preview" className="h-full w-full object-contain rounded-2xl" />
                <button 
                  onClick={() => {setFile(null); setPreview(null); setDna(null);}}
                  className="absolute top-4 right-4 p-2 bg-red-500/80 hover:bg-red-500 rounded-full"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </>
            ) : (
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-900 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-gray-800">
                  <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                </div>
                <p className="text-gray-400 mb-4">{t.uploadArea}</p>
                <input type="file" onChange={handleFileChange} className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" />
              </div>
            )}
          </div>

          <button 
            disabled={!file || loading}
            onClick={analyze}
            className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all ${!file || loading ? 'bg-gray-800 text-gray-600 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20'}`}
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>{t.analyzing}</span>
              </div>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                <span>{t.analyzeBtn}</span>
              </>
            )}
          </button>
        </div>

        <div className="glass-card rounded-3xl p-8 min-h-[400px]">
          {!dna && !loading && (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
              <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
              <p>{t.emptyState}</p>
            </div>
          )}

          {loading && (
            <div className="space-y-6 animate-pulse">
              <div className="h-8 bg-gray-800 rounded w-1/3"></div>
              <div className="space-y-3">
                {[1,2,3,4,5].map(i => <div key={i} className="h-12 bg-gray-800/50 rounded-xl"></div>)}
              </div>
            </div>
          )}

          {dna && (
            <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <span className="w-2 h-6 bg-indigo-500 rounded-full"></span>
                {t.resultsTitle}
              </h3>
              
              <div className="grid grid-cols-1 gap-4">
                <DNAItem label={t.labels.cameraAngle} value={dna.cameraAngle} />
                <DNAItem label={t.labels.lightingType} value={dna.lightingType} />
                <DNAItem label={t.labels.composition} value={dna.composition} />
                <DNAItem label={t.labels.emotionalMood} value={dna.emotionalMood} />
                <DNAItem label={t.labels.advertisingStyle} value={dna.advertisingStyle} />
                
                <div className="p-4 bg-gray-900 rounded-2xl border border-gray-800">
                  <p className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-2">{t.labels.colorPalette}</p>
                  <div className="flex gap-2">
                    {dna.colorPalette.map((color, i) => (
                      <div key={i} className="w-8 h-8 rounded-full shadow-inner border border-white/10" style={{ backgroundColor: color }} title={color}></div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button 
                  onClick={() => alert('DNA profile saved!')}
                  className="w-full py-3 bg-gray-800 hover:bg-gray-700 rounded-xl text-sm font-semibold transition-all"
                >
                  {t.saveBtn}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const DNAItem: React.FC<{ label: string, value: string }> = ({ label, value }) => (
  <div className="p-4 bg-gray-900 rounded-2xl border border-gray-800 hover:border-indigo-500/30 transition-all group">
    <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">{label}</p>
    <p className="text-white font-medium group-hover:text-indigo-400 transition-colors capitalize">{value}</p>
  </div>
);

export default VisualAnalysisView;

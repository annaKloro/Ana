
import React, { useState, useEffect } from 'react';
import WaveSimulation from './components/WaveSimulation';
import SeismicChat from './components/SeismicChat';
import { getLatestEarthquakes } from './services/geminiService';
import { WaveType, EarthquakeEvent } from './types';

const App: React.FC = () => {
  const [activeWave, setActiveWave] = useState<WaveType>(WaveType.P_WAVE);
  const [amplitude, setAmplitude] = useState(1);
  const [frequency, setFrequency] = useState(1);
  const [earthquakes, setEarthquakes] = useState<EarthquakeEvent[]>([]);
  const [loadingQuakes, setLoadingQuakes] = useState(true);

  useEffect(() => {
    const fetchQuakes = async () => {
      setLoadingQuakes(true);
      const data = await getLatestEarthquakes();
      setEarthquakes(data);
      setLoadingQuakes(false);
    };
    fetchQuakes();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="bg-slate-900/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-lg shadow-red-900/20">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              SismoExplorer
            </h1>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
            <a href="#simulador" className="hover:text-red-500 transition-colors">Simulador</a>
            <a href="#monitor" className="hover:text-red-500 transition-colors">Monitor Real-time</a>
            <a href="#educacao" className="hover:text-red-500 transition-colors">IA Assistente</a>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-12 space-y-24">
        {/* Hero Section */}
        <section className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-5xl md:text-7xl font-extrabold leading-tight">
              Explore o Coração da <span className="text-red-600">Terra</span>
            </h2>
            <p className="text-lg text-slate-400 max-w-xl">
              Uma jornada interativa pela ciência das ondas sísmicas. Entenda como a energia viaja através do nosso planeta e como monitoramos a atividade tectônica em tempo real.
            </p>
            <div className="flex gap-4">
              <button className="bg-red-600 hover:bg-red-500 px-8 py-4 rounded-full font-bold transition-all shadow-lg shadow-red-900/20">
                Iniciar Simulação
              </button>
              <button className="border border-slate-700 hover:bg-slate-800 px-8 py-4 rounded-full font-bold transition-all">
                Saber Mais
              </button>
            </div>
          </div>
          <div className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700 backdrop-blur-sm relative overflow-hidden group">
             <div className="absolute inset-0 bg-red-600/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
             <WaveSimulation type={WaveType.P_WAVE} amplitude={0.8} frequency={1.2} />
          </div>
        </section>

        {/* Simulator Section */}
        <section id="simulador" className="space-y-12">
          <div className="text-center space-y-4">
            <h3 className="text-3xl font-bold">Laboratório de Ondas</h3>
            <p className="text-slate-400">Ajuste os parâmetros para ver como diferentes ondas se comportam no subsolo.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <WaveSimulation type={activeWave} amplitude={amplitude} frequency={frequency} />
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {(Object.keys(WaveType) as Array<keyof typeof WaveType>).map((key) => (
                  <button
                    key={key}
                    onClick={() => setActiveWave(WaveType[key])}
                    className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all border ${
                      activeWave === WaveType[key] 
                        ? 'bg-red-600 border-red-500 text-white' 
                        : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500'
                    }`}
                  >
                    Onda {key.split('_')[0]}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 space-y-8">
              <h4 className="font-bold text-lg border-b border-slate-700 pb-4">Parâmetros de Controle</h4>
              
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <label className="text-slate-400">Amplitude</label>
                    <span className="text-red-500 font-mono">{amplitude.toFixed(1)}x</span>
                  </div>
                  <input 
                    type="range" min="0.1" max="2" step="0.1" 
                    value={amplitude} 
                    onChange={(e) => setAmplitude(parseFloat(e.target.value))}
                    className="w-full accent-red-600"
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <label className="text-slate-400">Frequência</label>
                    <span className="text-red-500 font-mono">{frequency.toFixed(1)}Hz</span>
                  </div>
                  <input 
                    type="range" min="0.5" max="3" step="0.1" 
                    value={frequency} 
                    onChange={(e) => setFrequency(parseFloat(e.target.value))}
                    className="w-full accent-red-600"
                  />
                </div>
              </div>

              <div className="p-4 bg-slate-900 rounded-xl text-sm text-slate-300 leading-relaxed italic">
                {activeWave === WaveType.P_WAVE && "Ondas P são as mais rápidas. Elas comprimem e expandem o material no sentido da propagação."}
                {activeWave === WaveType.S_WAVE && "Ondas S viajam apenas em sólidos. Elas movem o material perpendicularmente à direção da onda."}
                {activeWave === WaveType.RAYLEIGH && "Ondas de Rayleigh viajam pela superfície com um movimento elíptico, causando grande destruição."}
                {activeWave === WaveType.LOVE && "Ondas de Love são superficiais e movem o solo lateralmente, com grande amplitude horizontal."}
              </div>
            </div>
          </div>
        </section>

        {/* Real-time Monitor & AI Chat */}
        <section id="monitor" className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
             <div className="flex items-center justify-between">
                <h3 className="text-3xl font-bold flex items-center gap-3">
                   <span className="w-4 h-4 bg-red-500 rounded-full animate-ping"></span>
                   Eventos Recentes
                </h3>
                <span className="text-xs font-mono text-slate-500 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">LIVE FEED</span>
             </div>

             <div className="space-y-4">
                {loadingQuakes ? (
                  Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="h-24 bg-slate-800 rounded-2xl animate-pulse"></div>
                  ))
                ) : earthquakes.length > 0 ? (
                  earthquakes.map((quake, i) => (
                    <div key={i} className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 hover:border-red-500/50 transition-all group flex items-center justify-between">
                      <div className="space-y-1">
                        <h4 className="font-bold text-slate-200 group-hover:text-red-400 transition-colors">{quake.title}</h4>
                        <p className="text-sm text-slate-500">{quake.location} • {quake.time}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-black text-red-500">{quake.magnitude}</div>
                        <a href={quake.url} target="_blank" rel="noopener noreferrer" className="text-[10px] text-slate-600 hover:text-slate-400 underline">VER DETALHES</a>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center text-slate-500 bg-slate-800 rounded-2xl border border-slate-700 border-dashed">
                    Nenhum dado recente encontrado pela IA no momento.
                  </div>
                )}
             </div>

             <div className="bg-amber-900/10 border border-amber-900/30 p-6 rounded-2xl">
                <h5 className="text-amber-500 font-bold mb-2 flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  Você Sabia?
                </h5>
                <p className="text-amber-200/70 text-sm italic">
                  A escala Richter não tem um limite teórico, mas o material da Terra tem um limite de resistência. O maior terremoto já registrado foi o de Valdivia (1960), com 9.5 de magnitude.
                </p>
             </div>
          </div>

          <div id="educacao" className="space-y-8">
             <h3 className="text-3xl font-bold">Assistente Educativo</h3>
             <SeismicChat />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center">
               <span className="text-white font-bold text-xs">SE</span>
             </div>
             <span className="font-bold text-slate-400 tracking-wider">SismoExplorer</span>
          </div>
          <p className="text-slate-600 text-sm">
            © 2024 SismoExplorer. Dados de IA gerados via Gemini API. Ciência e Interatividade.
          </p>
          <div className="flex gap-6">
             <a href="#" className="text-slate-500 hover:text-white transition-colors text-xs font-mono uppercase tracking-widest">Privacy</a>
             <a href="#" className="text-slate-500 hover:text-white transition-colors text-xs font-mono uppercase tracking-widest">Open API</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;


/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, Droplets, ArrowRight, Factory, ShieldCheck, Zap } from 'lucide-react';

// --- BUFFER MECHANISM DIAGRAM ---
export const BufferMechanismDiagram: React.FC = () => {
  // State for the beaker
  const [hCount, setHCount] = useState(2); // Free H+ (Acid)
  const [ohCount, setOhCount] = useState(0); // Free OH- (Base)
  const [bufferHA, setBufferHA] = useState(6); // Weak Acid molecules
  const [bufferA, setBufferA] = useState(6);   // Conjugate Base molecules
  const [isBuffered, setIsBuffered] = useState(true);
  
  // Simulate pH (simplified log scale for visual)
  const calculatePH = () => {
    if (!isBuffered) {
        // Without buffer, changes are drastic
        const balance = hCount - ohCount;
        if (balance > 2) return 2.0; // Very Acidic
        if (balance === 2) return 7.0; // Neutral
        if (balance < 2) return 12.0; // Very Basic
        return 7.0;
    } else {
        // With buffer, Henderson-Hasselbalch equation concept
        const ratio = Math.log10(Math.max(1, bufferA) / Math.max(1, bufferHA));
        return 4.76 + ratio; 
    }
  };

  const ph = calculatePH();

  const addAcid = () => {
    if (isBuffered && bufferA > 0) {
        // Buffer action: A- consumes H+ to become HA
        setBufferA(p => p - 1);
        setBufferHA(p => p + 1);
    } else {
        setHCount(p => p + 1);
    }
  };

  const addBase = () => {
     if (isBuffered && bufferHA > 0) {
        // Buffer action: HA releases H+ to neutralize OH-, becoming A-
        setBufferHA(p => p - 1);
        setBufferA(p => p + 1);
     } else {
        setHCount(p => Math.max(0, p - 1)); // OH- removes H+
     }
  };

  const reset = () => {
      setHCount(2);
      setOhCount(0);
      setBufferHA(6);
      setBufferA(6);
  };

  return (
    <div className="flex flex-col items-center p-8 bg-white rounded-xl shadow-sm border border-stone-200 my-8 print:border-0 print:shadow-none print:p-0 print:bg-transparent print:block">
      
      {/* --- INTERACTIVE VIEW (Hidden on Print) --- */}
      <div className="print:hidden w-full flex flex-col items-center">
        <div className="flex justify-between w-full items-center mb-6">
            <h3 className="font-serif text-xl text-stone-800">Simulador de Buffer</h3>
            <button 
                onClick={() => { setIsBuffered(!isBuffered); reset(); }}
                className={`text-xs font-bold px-3 py-1 rounded-full transition-colors ${isBuffered ? 'bg-blue-100 text-blue-800' : 'bg-stone-200 text-stone-500'}`}
            >
                {isBuffered ? "Buffer ACTIVADO" : "Buffer DESACTIVADO"}
            </button>
        </div>

        {/* Beaker Visual */}
        <div className="relative w-64 h-64 border-b-4 border-x-4 border-stone-300 rounded-b-3xl bg-blue-50/50 overflow-hidden relative mb-6">
            {/* Liquid Level */}
            <div className="absolute bottom-0 w-full h-[80%] bg-blue-200/30 backdrop-blur-sm wave-animation"></div>
            
            <AnimatePresence>
                {/* Free H+ Ions */}
                {[...Array(hCount)].map((_, i) => (
                    <motion.div 
                        key={`h-${i}`}
                        initial={{ scale: 0, y: -20 }}
                        animate={{ scale: 1, x: Math.random() * 200 - 100, y: Math.random() * 150 + 50 }}
                        className="absolute w-6 h-6 bg-red-500 rounded-full text-white text-[10px] flex items-center justify-center font-bold shadow-sm"
                        style={{ left: '50%', top: '0%' }}
                    >H+</motion.div>
                ))}

                {/* Buffer Molecules */}
                {isBuffered && [...Array(bufferHA)].map((_, i) => (
                    <motion.div 
                        key={`ha-${i}`}
                        animate={{ x: Math.cos(i) * 80, y: Math.sin(i) * 40 + 120 }}
                        transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                        className="absolute w-8 h-8 bg-stone-600 rounded-full text-white text-[10px] flex items-center justify-center border-2 border-white shadow-sm"
                        style={{ left: '50%', top: '0%' }}
                    >HA</motion.div>
                ))}
                {isBuffered && [...Array(bufferA)].map((_, i) => (
                    <motion.div 
                        key={`a-${i}`}
                        animate={{ x: Math.sin(i) * 80, y: Math.cos(i) * 40 + 120 }}
                        transition={{ duration: 2.5, repeat: Infinity, repeatType: "reverse" }}
                        className="absolute w-8 h-8 bg-green-600 rounded-full text-white text-[10px] flex items-center justify-center border-2 border-white shadow-sm"
                        style={{ left: '50%', top: '0%' }}
                    >A-</motion.div>
                ))}
            </AnimatePresence>
        </div>

        {/* pH Meter */}
        <div className="w-full max-w-xs bg-stone-100 rounded-lg p-4 mb-6 flex items-center justify-between border border-stone-200">
            <span className="text-sm font-bold text-stone-500 uppercase tracking-wider">Medidor de pH</span>
            <div className={`text-2xl font-mono font-bold transition-colors duration-500 ${Math.abs(ph - 4.76) < 0.5 ? 'text-green-600' : 'text-red-500'}`}>
                {ph.toFixed(2)}
            </div>
        </div>

        {/* Controls */}
        <div className="flex gap-4">
            <button 
                onClick={addAcid}
                className="flex items-center gap-2 px-4 py-2 bg-red-100 hover:bg-red-200 text-red-800 rounded-lg transition-colors font-medium"
            >
                + Ácido (H+)
            </button>
            <button 
                onClick={addBase}
                className="flex items-center gap-2 px-4 py-2 bg-blue-100 hover:bg-blue-200 text-blue-800 rounded-lg transition-colors font-medium"
            >
                + Base (OH-)
            </button>
            <button onClick={reset} className="p-2 text-stone-400 hover:text-stone-600"><RotateCcw size={20} /></button>
        </div>
        
        <p className="mt-6 text-xs text-stone-500 text-center max-w-sm italic">
            {isBuffered 
                ? "El buffer absorbe los iones añadidos, manteniendo el pH relativamente estable (cerca de 4.76)." 
                : "Sin buffer, añadir pequeñas cantidades de ácido o base causa cambios drásticos de pH."}
        </p>
      </div>

      {/* --- STATIC PRINT VIEW (Visible only on Print) --- */}
      <div className="hidden print:flex w-full flex-col items-center border border-stone-300 rounded-xl p-4 bg-white">
           <div className="text-center text-stone-500 font-bold uppercase tracking-widest mb-2 text-xs">Diagrama Estático: Mecanismo de Buffer</div>
           
           <div className="flex justify-between items-center w-full max-w-2xl gap-4">
               
               {/* Step 1: Acid Input */}
               <div className="flex flex-col items-center text-center flex-1">
                   <div className="w-16 h-16 rounded-full bg-red-100 border-2 border-red-200 flex flex-col items-center justify-center mb-2">
                       <span className="text-xl font-bold text-red-800">H+</span>
                       <span className="text-[9px] text-red-600 uppercase">Ácido</span>
                   </div>
                   <p className="text-[10px] text-stone-600">Se añade ácido fuerte al sistema</p>
               </div>

               <div className="text-xl text-stone-400">→</div>

               {/* Step 2: Buffer Action */}
               <div className="flex flex-col items-center text-center flex-1">
                    <div className="w-20 h-20 rounded-full bg-stone-50 border-2 border-stone-200 flex flex-col items-center justify-center mb-2 p-1">
                         <div className="text-[9px] text-stone-500 mb-1">Intercambio</div>
                         <div className="flex items-center gap-1 text-xs font-bold text-stone-800">
                             <span className="text-pink-600">A⁻</span> + <span className="text-red-600">H⁺</span> ⇌ <span className="text-blue-600">HA</span>
                         </div>
                    </div>
                    <p className="text-[10px] text-stone-600">La base conjugada atrapa el protón</p>
               </div>

               <div className="text-xl text-stone-400">→</div>

               {/* Step 3: Result */}
               <div className="flex flex-col items-center text-center flex-1">
                   <div className="w-16 h-16 rounded-full bg-green-100 border-2 border-green-200 flex flex-col items-center justify-center mb-2">
                       <span className="text-lg font-bold text-green-800">Estable</span>
                       <span className="text-[9px] text-green-600 uppercase">pH ~ 4.7</span>
                   </div>
                   <p className="text-[10px] text-stone-600">El pH se mantiene constante</p>
               </div>

           </div>
      </div>

    </div>
  );
};

// --- DYEING PROCESS DIAGRAM ---
export const DyeingProcessDiagram: React.FC = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
        setStep(s => (s + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center p-8 bg-[#F5F4F0] rounded-xl border border-stone-200 my-8 print:border-0 print:shadow-none print:p-0 print:bg-white print:my-2">
      
      {/* --- INTERACTIVE VIEW --- */}
      <div className="print:hidden w-full flex flex-col items-center">
        <p className="text-sm text-stone-600 mb-6 text-center max-w-md">
            Cómo el pH influye en la migración y fijación del colorante en la fibra.
        </p>

        <div className="relative w-full max-w-lg h-64 bg-white rounded-lg shadow-inner overflow-hidden mb-6 border border-stone-200 flex items-stretch">
            {/* Fiber Representation */}
            <div className="w-1/3 h-full bg-stone-200 relative flex items-center justify-center overflow-hidden border-r border-stone-300">
                {/* Fiber Texture */}
                <div className="absolute inset-0 opacity-20 bg-[repeating-linear-gradient(45deg,transparent,transparent_5px,#000_5px,#000_6px)]"></div>
                <span className="relative z-10 font-serif font-bold text-stone-500 -rotate-90 text-xl">FIBRA</span>
                
                {/* Fixed Dyes */}
                <AnimatePresence>
                    {step >= 2 && [...Array(15)].map((_, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="absolute w-3 h-3 rounded-full bg-indigo-600"
                            style={{ left: Math.random() * 80 + '%', top: Math.random() * 90 + '%' }}
                        />
                    ))}
                </AnimatePresence>
            </div>

            {/* Dye Bath Area */}
            <div className="flex-1 h-full bg-blue-50 relative p-4">
                <div className="absolute top-2 right-2 text-xs font-bold text-blue-400 uppercase tracking-wider">Baño de Tinte</div>
                
                <AnimatePresence mode='wait'>
                    {step === 0 && (
                        <motion.div key="s0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 flex items-center justify-center">
                            <div className="text-center">
                                <p className="text-sm font-bold text-stone-600 mb-2">1. Migración</p>
                                <div className="grid grid-cols-4 gap-4">
                                    {[...Array(8)].map((_, i) => <motion.div key={i} animate={{ x: [-10, 10, -10], y: [-10, 10, -10] }} transition={{ duration: 2, repeat: Infinity }} className="w-4 h-4 bg-indigo-500 rounded-full opacity-70" />)}
                                </div>
                            </div>
                        </motion.div>
                    )}
                    {step === 1 && (
                        <motion.div key="s1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 flex items-center justify-center">
                            <div className="text-center z-10">
                                <p className="text-sm font-bold text-stone-600 mb-2">2. Ajuste de pH (Buffer)</p>
                                <div className="flex gap-1 justify-center">
                                    <ArrowRight className="text-green-600 animate-pulse" />
                                    <ArrowRight className="text-green-600 animate-pulse delay-75" />
                                </div>
                            </div>
                            {[...Array(8)].map((_, i) => (
                                <motion.div 
                                    key={i} 
                                    initial={{ x: 100, opacity: 0 }}
                                    animate={{ x: -80, opacity: 1 }} 
                                    transition={{ duration: 1.5, ease: "easeInOut" }} 
                                    className="absolute w-4 h-4 bg-indigo-600 rounded-full top-1/2"
                                    style={{ marginTop: (i * 20) - 80 }}
                                />
                            ))}
                        </motion.div>
                    )}
                    {step === 2 && (
                        <motion.div key="s2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 flex items-center justify-center">
                            <div className="text-center">
                                <p className="text-sm font-bold text-stone-600">3. Fijación</p>
                                <p className="text-xs text-green-600 font-bold mt-1">Color Uniforme</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>

        <div className="flex gap-2">
            {["Migración", "Control pH", "Fijación"].map((label, s) => (
                <div key={s} className={`flex flex-col items-center gap-2 transition-all duration-300 ${step === s ? 'opacity-100' : 'opacity-40'}`}>
                    <div className={`h-1 rounded-full ${step === s ? 'w-16 bg-nobel-blue' : 'w-8 bg-stone-300'}`}></div>
                    <span className="text-[10px] uppercase tracking-widest">{label}</span>
                </div>
            ))}
        </div>
      </div>

      {/* --- STATIC PRINT VIEW (Storyboard) --- */}
      <div className="hidden print:grid grid-cols-3 gap-2 w-full">
           {/* Frame 1 */}
           <div className="border border-stone-300 rounded p-2 text-center bg-white">
               <div className="h-16 bg-blue-50 rounded mb-1 relative flex items-center justify-center overflow-hidden">
                   {/* Scattered dots */}
                   {[...Array(6)].map((_,i) => (
                       <div key={i} className="absolute w-2 h-2 bg-indigo-400 rounded-full" style={{ top: Math.random()*80+'%', left: Math.random()*80+'%' }}></div>
                   ))}
               </div>
               <div className="text-[10px] font-bold uppercase text-stone-600">1. Migración</div>
           </div>

           {/* Frame 2 */}
           <div className="border border-stone-300 rounded p-2 text-center bg-white">
               <div className="h-16 bg-blue-50 rounded mb-1 relative flex items-center justify-center overflow-hidden">
                   {/* Moving dots arrow */}
                   <ArrowRight size={20} className="text-green-600" />
               </div>
               <div className="text-[10px] font-bold uppercase text-stone-600">2. Buffer / pH</div>
           </div>

           {/* Frame 3 */}
           <div className="border border-stone-300 rounded p-2 text-center bg-white">
               <div className="h-16 bg-stone-100 rounded mb-1 relative flex items-center justify-center overflow-hidden border border-stone-200">
                    <div className="absolute inset-0 bg-stone-200 opacity-50 w-full"></div>
                    {/* Fixed dots inside fiber color */}
                    <div className="grid grid-cols-3 gap-2 z-10">
                         {[...Array(6)].map((_,i) => (
                             <div key={i} className="w-2 h-2 bg-indigo-800 rounded-full"></div>
                         ))}
                    </div>
               </div>
               <div className="text-[10px] font-bold uppercase text-stone-600">3. Fijación</div>
           </div>
      </div>

    </div>
  );
};

// --- ENGINEERING APPLICATIONS DIAGRAM ---
export const EngineeringApplications: React.FC = () => {
    const [activeTab, setActiveTab] = useState(0);
    const [simulationState, setSimulationState] = useState(false);

    useEffect(() => {
        setSimulationState(false);
    }, [activeTab]);

    const tabs = [
        { id: 0, title: "Tratamiento de Efluentes", icon: <Droplets size={18} />, desc: "Neutralización de aguas residuales." },
        { id: 1, title: "Bio-pulido Enzimático", icon: <Zap size={18} />, desc: "Activación de enzimas en acabados." },
        { id: 2, title: "Protección de Calderas", icon: <Factory size={18} />, desc: "Prevención de corrosión." }
    ];

    return (
        <div className="bg-white rounded-2xl shadow-lg border border-stone-200 overflow-hidden max-w-5xl mx-auto break-inside-avoid page-break-inside-avoid print:border-0 print:shadow-none">
            
            {/* INTERACTIVE TAB HEADER (Hidden on print) */}
            <div className="flex flex-col md:flex-row border-b border-stone-200 no-print">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex-1 p-6 flex items-center gap-3 text-left transition-all ${activeTab === tab.id ? 'bg-nobel-blue text-white' : 'hover:bg-stone-50 text-stone-600'}`}
                    >
                        <div className={`p-2 rounded-full ${activeTab === tab.id ? 'bg-white/20' : 'bg-stone-200'}`}>
                            {tab.icon}
                        </div>
                        <div>
                            <h4 className="font-serif font-medium text-lg">{tab.title}</h4>
                        </div>
                    </button>
                ))}
            </div>

            {/* PRINT LAYOUT (Visible only on print - showing all items with static visuals) */}
            <div className="hidden print:block p-4">
                {tabs.map((tab) => (
                    <div key={tab.id} className="mb-4 border-b border-stone-200 pb-2 last:border-0 flex gap-4 items-start break-inside-avoid">
                        {/* Static Visual Snapshot for Print */}
                        <div className="w-24 h-16 border border-stone-300 rounded bg-stone-50 flex items-center justify-center shrink-0">
                            {tab.id === 0 && (
                                <div className="flex items-center gap-1">
                                    <div className="w-4 h-8 bg-purple-800 rounded-b border border-purple-900"></div>
                                    <ArrowRight size={10} />
                                    <div className="w-4 h-8 bg-blue-500 rounded-b border border-blue-600"></div>
                                </div>
                            )}
                            {tab.id === 1 && (
                                <div className="relative">
                                    <div className="w-8 h-1 bg-stone-400 rounded"></div>
                                    <div className="absolute -top-2 left-2 w-4 h-4 bg-yellow-400 rounded-full border border-yellow-600" style={{clipPath:"polygon(100% 0%, 100% 100%, 50% 50%, 0% 100%, 0% 0%)"}}></div>
                                </div>
                            )}
                            {tab.id === 2 && (
                                <div className="w-10 h-6 rounded-full border-2 border-stone-600 bg-stone-300 flex items-center justify-center">
                                    <ShieldCheck size={12} className="text-green-700"/>
                                </div>
                            )}
                        </div>
                        <div className="flex-1">
                            <h4 className="font-serif font-bold text-sm mb-1 text-black flex items-center gap-2">
                                {tab.title}
                            </h4>
                            <p className="text-xs text-stone-800 text-justify leading-tight">
                                {tab.id === 0 && "Las descargas textiles son alcalinas. Se usan buffers para neutralizar el agua a pH 7-8 antes de verterla."}
                                {tab.id === 1 && "Las enzimas 'Cellulase' para biopulido requieren pH estricto (4.5-5.0) para activarse."}
                                {tab.id === 2 && "Calderas: pH alcalino (8.5-9.5) necesario para evitar corrosión de tuberías."}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* INTERACTIVE LAYOUT (Hidden in Print) */}
            <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center min-h-[400px] print:hidden">
                <div>
                    <div className="inline-block mb-4 px-3 py-1 bg-stone-100 text-stone-600 text-xs font-bold tracking-widest uppercase rounded-full">
                        {tabs[activeTab].title}
                    </div>
                    <p className="text-xl text-stone-800 mb-6 leading-relaxed">
                        {activeTab === 0 && "Las descargas textiles suelen ser altamente alcalinas (pH > 11). Se utilizan sistemas de ácido sulfúrico/buffer para neutralizar el agua a pH 7-8 antes de devolverla al medio ambiente, protegiendo la vida acuática."}
                        {activeTab === 1 && "Las enzimas 'Cellulase' se usan para quitar la pelusa del algodón (bio-pulido). Estas son proteínas biológicas que solo funcionan en un rango estricto de pH (generalmente 4.5 - 5.0). Un buffer es obligatorio para que funcionen."}
                        {activeTab === 2 && "El agua de las calderas que generan vapor para el teñido debe mantenerse a un pH alcalino (8.5 - 9.5) usando buffers de fosfato. Si el pH baja, las tuberías sufren corrosión ácida, destruyendo la planta."}
                    </p>
                    <button 
                        onClick={() => setSimulationState(!simulationState)}
                        className="flex items-center gap-2 px-6 py-3 bg-stone-900 text-white rounded-lg hover:bg-stone-800 transition-all shadow-md"
                    >
                       {simulationState ? <RotateCcw size={18} /> : <Play size={18} />}
                       {simulationState ? "Reiniciar Simulación" : "Ver Efecto"}
                    </button>
                </div>

                <div className="bg-stone-100 rounded-xl border border-stone-200 h-80 relative overflow-hidden flex items-center justify-center">
                    
                    {/* VISUAL 1: WASTEWATER TREATMENT */}
                    {activeTab === 0 && (
                        <div className="relative w-full h-full flex flex-col items-center justify-center p-4">
                            <div className="flex items-end gap-1">
                                {/* Dirty Tank */}
                                <div className="w-24 h-32 border-2 border-stone-400 rounded-b-lg bg-white relative overflow-hidden">
                                    <div className="absolute bottom-0 w-full h-full bg-purple-900/80 flex items-center justify-center text-xs text-white font-bold">
                                        pH 12
                                    </div>
                                </div>
                                <ArrowRight className="mb-12 text-stone-400" />
                                {/* Treatment Tank */}
                                <div className="w-24 h-32 border-2 border-stone-400 rounded-b-lg bg-white relative overflow-hidden">
                                    <motion.div 
                                        animate={{ 
                                            backgroundColor: simulationState ? "#3b82f6" : "#581c87",
                                            height: "80%"
                                        }}
                                        className="absolute bottom-0 w-full transition-colors duration-1000 flex items-center justify-center text-xs text-white font-bold"
                                    >
                                        {simulationState ? "pH 7 (Neutro)" : "pH 12 (Tóxico)"}
                                    </motion.div>
                                    {/* Drops adding acid */}
                                    {simulationState && (
                                        <motion.div 
                                            initial={{ y: -20, opacity: 0 }} 
                                            animate={{ y: 50, opacity: [0, 1, 0] }} 
                                            transition={{ repeat: Infinity, duration: 0.8 }}
                                            className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-yellow-400 rounded-full"
                                        />
                                    )}
                                </div>
                            </div>
                            <div className="mt-4 text-sm font-bold text-stone-500">
                                {simulationState ? "✔ Vertido Seguro" : "⚠ Peligro Ambiental"}
                            </div>
                        </div>
                    )}

                    {/* VISUAL 2: ENZYMES */}
                    {activeTab === 1 && (
                        <div className="relative w-full h-full flex flex-col items-center justify-center">
                            {/* Fabric Surface */}
                            <div className="w-64 h-32 bg-stone-300 rounded-lg relative overflow-hidden mb-4 flex items-end">
                                {/* Fuzz */}
                                <div className="flex justify-around w-full pb-4 px-2">
                                    {[1,2,3,4,5].map(i => (
                                        <motion.div 
                                            key={i}
                                            animate={{ 
                                                height: simulationState ? 0 : 20,
                                                opacity: simulationState ? 0 : 1
                                            }}
                                            transition={{ delay: i * 0.2, duration: 0.5 }}
                                            className="w-1 bg-stone-500 rounded-full"
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Pacman Enzyme */}
                            <motion.div 
                                animate={{ 
                                    x: simulationState ? [ -80, 80 ] : 0,
                                    opacity: simulationState ? 1 : 0.3,
                                    rotate: simulationState ? 0 : 90
                                }}
                                transition={{ duration: 3, repeat: simulationState ? Infinity : 0, repeatType: "mirror" }}
                                className="absolute w-12 h-12 bg-yellow-400 rounded-full overflow-hidden z-10 shadow-lg flex items-center justify-center text-[8px] font-bold text-yellow-900"
                                style={{ clipPath: "polygon(100% 0%, 100% 100%, 50% 50%, 0% 100%, 0% 0%)"}}
                            >
                                ENZIMA
                            </motion.div>

                            <div className={`mt-4 px-4 py-2 rounded-lg text-sm font-bold ${simulationState ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                                {simulationState ? "pH 5.0: Enzima Activa" : "pH Incorrecto: Enzima Inactiva"}
                            </div>
                        </div>
                    )}

                    {/* VISUAL 3: BOILERS */}
                    {activeTab === 2 && (
                        <div className="relative w-full h-full flex flex-col items-center justify-center">
                            <div className="relative w-64 h-32 bg-stone-800 rounded-full border-4 border-stone-600 flex items-center justify-center overflow-hidden">
                                {/* Inner Pipe Surface */}
                                <motion.div 
                                    animate={{ 
                                        backgroundColor: simulationState ? "#64748b" : "#7f1d1d"
                                    }}
                                    className="absolute inset-2 rounded-full flex items-center justify-center"
                                >
                                    {/* Steam flowing */}
                                    <motion.div 
                                        animate={{ x: [-20, 20], opacity: [0.5, 1, 0.5] }}
                                        transition={{ repeat: Infinity, duration: 1 }}
                                        className="text-white/50 font-mono text-xs"
                                    >
                                        VAPOR
                                    </motion.div>
                                </motion.div>

                                {/* Corrosion Texture */}
                                {!simulationState && (
                                    <motion.div 
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/rust.png')] opacity-50 mix-blend-overlay"
                                    />
                                )}
                            </div>

                            <div className="flex gap-4 mt-6">
                                <div className={`flex items-center gap-2 px-4 py-2 rounded border ${simulationState ? "bg-green-50 border-green-200 text-green-700" : "bg-stone-200 border-stone-300 text-stone-400"}`}>
                                    <ShieldCheck size={16} />
                                    <span className="text-xs font-bold">Buffer PO₄³⁻</span>
                                </div>
                            </div>
                            
                            <div className="mt-2 text-xs text-stone-500">
                                {simulationState ? "Tubería Protegida (Sin Corrosión)" : "¡Alerta! Corrosión Ácida Detectada"}
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}

export const ColorConsistencyChart: React.FC = () => {
    return <div className="hidden"></div>;
}

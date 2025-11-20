
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { HeroScene } from './components/QuantumScene';
import { BufferMechanismDiagram, DyeingProcessDiagram, EngineeringApplications } from './components/Diagrams';
import { ArrowDown, Menu, X, FlaskConical, Users, BookOpen, Atom, Cog, Download, Printer } from 'lucide-react';

const TeamMember = ({ name, role }: { name: string, role: string }) => {
  return (
    <div className="flex flex-col items-center p-6 bg-white rounded-xl border border-stone-200 shadow-sm hover:shadow-md transition-all duration-300 w-full md:w-80 break-inside-avoid page-break-inside-avoid print:border print:shadow-none print:w-auto print:p-2 print:bg-transparent">
      <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mb-4 text-stone-400 print:hidden">
        <Users size={24} />
      </div>
      <h3 className="font-serif text-lg text-stone-900 text-center mb-1 print:text-xs print:font-bold print:whitespace-nowrap">{name}</h3>
      <p className="text-xs text-nobel-blue font-bold uppercase tracking-widest text-center bg-stone-50 px-3 py-1 rounded-full print:bg-transparent print:text-stone-600 print:p-0 print:text-[10px]">{role}</p>
    </div>
  );
};

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const scrollToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F8F4] text-stone-800 selection:bg-nobel-blue selection:text-white">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#F9F8F4]/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'} no-print`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 bg-nobel-blue rounded-full flex items-center justify-center text-white font-serif font-bold text-xl shadow-sm pb-1">pH</div>
            <span className={`font-serif font-bold text-lg tracking-wide transition-opacity ${scrolled ? 'opacity-100' : 'opacity-0 md:opacity-100'}`}>
              QUÍMICA <span className="text-nobel-blue">TEXTIL</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-stone-600">
            <a href="#concepto" onClick={scrollToSection('concepto')} className="hover:text-nobel-blue transition-colors cursor-pointer uppercase">Concepto</a>
            <a href="#ejemplo" onClick={scrollToSection('ejemplo')} className="hover:text-nobel-blue transition-colors cursor-pointer uppercase">Ecuación</a>
            <a href="#ingenieria" onClick={scrollToSection('ingenieria')} className="hover:text-nobel-blue transition-colors cursor-pointer uppercase">Ingeniería</a>
            <a href="#conclusion" onClick={scrollToSection('conclusion')} className="hover:text-nobel-blue transition-colors cursor-pointer uppercase">Conclusión</a>
            <button 
                onClick={handlePrint}
                className="flex items-center gap-2 px-4 py-2 bg-stone-900 text-white rounded-full hover:bg-nobel-blue transition-colors shadow-lg"
            >
                <Download size={16} /> PDF / Infografía
            </button>
          </div>

          <button className="md:hidden text-stone-900 p-2" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#F9F8F4] flex flex-col items-center justify-center gap-8 text-xl font-serif animate-fade-in no-print">
            <a href="#concepto" onClick={scrollToSection('concepto')} className="hover:text-nobel-blue transition-colors cursor-pointer uppercase">Concepto</a>
            <a href="#ejemplo" onClick={scrollToSection('ejemplo')} className="hover:text-nobel-blue transition-colors cursor-pointer uppercase">Ecuación</a>
            <a href="#ingenieria" onClick={scrollToSection('ingenieria')} className="hover:text-nobel-blue transition-colors cursor-pointer uppercase">Ingeniería</a>
            <a href="#conclusion" onClick={scrollToSection('conclusion')} className="hover:text-nobel-blue transition-colors cursor-pointer uppercase">Conclusión</a>
            <button onClick={handlePrint} className="flex items-center gap-2 px-6 py-2 bg-stone-900 text-white rounded-full">
                <Download size={18} /> Descargar
            </button>
        </div>
      )}

      {/* Floating Print Button (Visible on mobile too) */}
      <button 
        onClick={handlePrint}
        className="fixed bottom-6 right-6 z-50 bg-nobel-blue text-white p-4 rounded-full shadow-2xl hover:bg-blue-700 transition-colors md:hidden no-print"
        aria-label="Descargar Infografía"
      >
        <Printer size={24} />
      </button>

      {/* PRINT ONLY HEADER (Visible only in PDF) */}
      <div className="print-only text-center pt-6 pb-4 border-b-2 border-nobel-blue mb-4">
          <div className="flex items-center justify-center gap-4 mb-2">
              <div className="w-8 h-8 bg-nobel-blue text-white rounded-full flex items-center justify-center text-lg font-bold">pH</div>
          </div>
          <h1 className="text-3xl font-serif font-bold text-nobel-blue mb-1">SISTEMAS BUFFER EN TEXTILES</h1>
          <p className="text-sm uppercase tracking-widest text-stone-500">Importancia del Control de pH en Procesos de Teñido</p>
      </div>

      {/* 1. TITULO CLARO (Interactive Version) */}
      <header className="relative h-[90vh] flex items-center justify-center overflow-hidden canvas-container print:hidden">
        <HeroScene />
        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(249,248,244,0.85)_0%,rgba(249,248,244,0.5)_50%,rgba(249,248,244,0.2)_100%)]" />

        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="inline-block mb-6 px-4 py-1 border border-nobel-blue text-nobel-blue text-xs tracking-[0.3em] uppercase font-bold rounded-full backdrop-blur-sm bg-white/30">
            Proyecto de Química Aplicada
          </div>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium leading-tight mb-6 text-stone-900 drop-shadow-sm">
            Sistemas Buffer<br/>
            <span className="text-3xl md:text-5xl text-stone-600 block mt-4 font-normal italic">en Procesos de Teñido Textil</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-stone-700 font-light leading-relaxed mb-12">
            Visualización interactiva sobre el control del pH y el equilibrio químico.
          </p>
          
          <div className="flex justify-center no-print">
             <a href="#concepto" onClick={scrollToSection('concepto')} className="animate-bounce p-3 bg-white rounded-full shadow-md text-nobel-blue hover:bg-nobel-blue hover:text-white transition-colors">
                <ArrowDown size={24} />
             </a>
          </div>
        </div>
      </header>

      <main>
        {/* 2. CONCEPTO DEL SISTEMA BUFFER */}
        <section id="concepto" className="py-24 bg-white print:py-2">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center print:gap-6">
                <div className="print:w-full">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-100 text-stone-600 text-xs font-bold tracking-widest uppercase rounded-full mb-6 print:hidden">
                        <BookOpen size={14}/> DEFINICIÓN
                    </div>
                    <h2 className="font-serif text-4xl md:text-5xl mb-6 text-stone-900 print:text-xl print:mb-2 print:mt-0 print:text-left">¿Qué es un Buffer?</h2>
                    <div className="w-20 h-1 bg-nobel-blue mb-8 print:hidden"></div>
                    <p className="text-lg text-stone-700 mb-6 leading-relaxed print:text-sm print:mb-2">
                        Un <strong>sistema buffer</strong> (o solución amortiguadora) es una mezcla química capaz de 
                        <span className="bg-yellow-100 px-1 mx-1 rounded text-stone-900 font-medium print:bg-transparent print:font-bold">resistir cambios drásticos en el pH</span> 
                        cuando se le añaden pequeñas cantidades de ácido o base.
                    </p>
                    <p className="text-lg text-stone-700 mb-6 leading-relaxed print:text-sm print:mb-2">
                        Imagina que es una "esponja química": si hay exceso de ácido, el buffer lo absorbe; si falta ácido, el buffer lo libera. Esto es vital en la industria textil para evitar manchas y asegurar que el tinte se fije correctamente a la fibra.
                    </p>
                </div>
                <div className="bg-[#F5F4F0] p-8 rounded-2xl border border-stone-200 break-inside-avoid page-break-inside-avoid print:bg-white print:p-0 print:border-0 print:mt-2">
                    <h3 className="font-serif text-xl text-center mb-4 text-stone-600 print:text-left print:font-bold print:text-black print:text-sm">Aplicación Práctica: Fijación del Color</h3>
                    <DyeingProcessDiagram />
                </div>
            </div>
          </div>
        </section>

        {/* 3. EJEMPLO QUÍMICO Y ECUACIÓN */}
        <section id="ejemplo" className="py-24 bg-stone-900 text-white relative overflow-hidden print:bg-white print:text-black print:py-2 break-inside-avoid page-break-inside-avoid">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-900/20 to-transparent pointer-events-none no-print"></div>
            
            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16 print:mb-4">
                     <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-800 text-blue-300 text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-stone-700 print:hidden">
                        <Atom size={14}/> QUÍMICA PURA
                    </div>
                    <h2 className="font-serif text-4xl md:text-5xl mb-6 print:text-xl print:text-black print:mb-2 print:mt-0">Ejemplo: Ácido Acético / Acetato</h2>
                    <p className="text-xl text-stone-300 leading-relaxed print:text-stone-700 print:text-sm">
                        Este es el sistema buffer más común utilizado en el teñido de lana y poliamida para mantener un pH ácido (4.5 - 5.5).
                    </p>
                </div>

                {/* Equation Display */}
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 md:p-12 mb-16 max-w-4xl mx-auto shadow-2xl print:bg-white print:border-stone-300 print:shadow-none print:mb-4 print:p-2 print:border-b">
                    <div className="text-center mb-4 text-sm text-stone-400 uppercase tracking-wider font-medium print:text-stone-600 print:text-xs">Ecuación de Equilibrio Ácido-Base</div>
                    
                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-2xl md:text-4xl font-serif font-medium py-4 print:py-0">
                        <div className="flex flex-col items-center group">
                            <span className="text-blue-300 group-hover:scale-110 transition-transform print:text-blue-800 print:font-bold">CH₃COOH</span>
                            <span className="text-xs text-stone-500 mt-2 font-sans tracking-wide print:text-stone-600">Ácido Acético (HA)</span>
                        </div>
                        
                        <div className="text-stone-500 flex flex-col items-center px-4 print:text-black print:px-2">
                            <span>⇌</span>
                        </div>

                        <div className="flex flex-col items-center group">
                            <span className="text-pink-300 group-hover:scale-110 transition-transform print:text-pink-700 print:font-bold">CH₃COO⁻</span>
                            <span className="text-xs text-stone-500 mt-2 font-sans tracking-wide print:text-stone-600">Ion Acetato (A⁻)</span>
                        </div>
                        
                        <div className="text-stone-500 text-xl print:text-black">+</div>
                        
                        <div className="flex flex-col items-center group">
                            <span className="text-white group-hover:scale-110 transition-transform print:text-black print:font-bold">H⁺</span>
                            <span className="text-xs text-stone-500 mt-2 font-sans tracking-wide print:text-stone-600">Protón</span>
                        </div>
                    </div>
                    
                    <p className="text-center mt-8 text-stone-300 text-sm md:text-base max-w-2xl mx-auto bg-stone-800/50 p-4 rounded-lg print:bg-transparent print:text-stone-800 print:italic print:mt-2 print:p-0 print:text-xs">
                        El ácido acético (HA) actúa como reserva de acidez, y el ion acetato (A⁻) neutraliza cualquier ácido fuerte añadido, manteniendo el equilibrio.
                    </p>
                </div>

                {/* Interactive Simulator */}
                <div className="max-w-5xl mx-auto break-inside-avoid page-break-inside-avoid">
                     <h3 className="text-center text-2xl font-serif mb-8 text-stone-200 print:text-black print:text-lg print:mb-2">Mecanismo de Acción</h3>
                     <BufferMechanismDiagram />
                </div>
            </div>
        </section>

        {/* NEW SECTION: 3 EJEMPLOS APLICADOS EN INGENIERIA */}
        <section id="ingenieria" className="py-24 bg-[#F5F4F0] print:bg-white print:py-2 page-break-before">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16 print:mb-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-200 text-stone-700 text-xs font-bold tracking-widest uppercase rounded-full mb-6 print:hidden">
                        <Cog size={14}/> INGENIERÍA APLICADA
                    </div>
                    <h2 className="font-serif text-4xl md:text-5xl mb-6 text-stone-900 print:text-xl print:mb-2 print:mt-0">Aplicaciones en Ingeniería</h2>
                    <p className="text-lg text-stone-600 leading-relaxed print:text-sm">
                        Más allá del teñido básico, los sistemas buffer son críticos en diversas ramas de la ingeniería industrial y ambiental.
                    </p>
                </div>
                
                <EngineeringApplications />

            </div>
        </section>

        {/* 4. CONCLUSIÓN BREVE */}
        <section id="conclusion" className="py-20 bg-white border-t border-stone-200 break-inside-avoid page-break-inside-avoid print:py-4 print:border-0">
            <div className="container mx-auto px-6 text-center max-w-3xl">
                <div className="mb-6 flex justify-center print:hidden">
                    <FlaskConical size={40} className="text-nobel-blue" />
                </div>
                <h2 className="font-serif text-3xl md:text-4xl mb-6 text-stone-900 print:text-xl print:mb-2">Conclusión</h2>
                <p className="text-xl text-stone-700 leading-relaxed mb-8 print:text-sm print:text-justify">
                    El uso correcto de sistemas buffer no es opcional, es fundamental. Garantiza la <strong className="text-nobel-blue">reproducibilidad del color</strong>, minimiza el daño a las fibras textiles y reduce costos al evitar reprocesos. Sin ellos, el teñido industrial sería impredecible.
                </p>
                <div className="w-32 h-1 bg-stone-300 mx-auto rounded-full print:hidden"></div>
            </div>
        </section>

        {/* 5. INTEGRANTES DEL EQUIPO */}
        <section id="equipo" className="py-24 bg-stone-50 print:bg-white break-inside-avoid page-break-inside-avoid print:py-4">
           <div className="container mx-auto px-6">
                <div className="text-center mb-12 print:mb-4">
                    <div className="inline-block mb-3 text-xs font-bold tracking-widest text-stone-500 uppercase">CRÉDITOS</div>
                    <h2 className="font-serif text-3xl md:text-5xl mb-4 text-stone-900 print:text-xl">Integrantes del Equipo</h2>
                </div>
                
                <div className="flex flex-wrap justify-center gap-8 print:gap-4 print:grid print:grid-cols-2">
                    <TeamMember name="Denis Moises Velasquez Barrientos" role="20082044" />
                    <TeamMember name="Tifani Lucrecia Martinez Calix" role="2019110423" />
                    <TeamMember name="Isai Michel Rubio Zuniga" role="2024130255" />
                    <TeamMember name="Lizdy Maryeri Cruz Linarez" role="2023110163" />
                    <TeamMember name="Francisco Antonio Ramos Estrada" role="2025210085" />
                </div>
           </div>
        </section>

      </main>

      <footer className="bg-stone-900 text-stone-400 py-8 border-t border-stone-800 no-print">
        <div className="container mx-auto px-6 text-center">
             <p className="text-sm font-mono opacity-60">© 2024 Presentación Química Textil. Proyecto Académico.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;

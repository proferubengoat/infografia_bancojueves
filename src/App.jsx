import React, { useState, useEffect } from 'react';

/**
 * Caso de Estudio: Hackeo Banco de Chile (2018)
 * Optimizado para carga vía CDN en entorno Vite.
 */

const App = () => {
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    // 1. Inyectar Tailwind CSS
    if (!document.getElementById('tailwind-cdn')) {
      const script = document.createElement('script');
      script.id = 'tailwind-cdn';
      script.src = 'https://cdn.tailwindcss.com';
      document.head.appendChild(script);
    }

    // 2. Inyectar Lucide Icons y forzar renderizado
    if (!document.getElementById('lucide-cdn')) {
      const script = document.createElement('script');
      script.id = 'lucide-cdn';
      script.src = 'https://unpkg.com/lucide@latest';
      script.onload = () => {
        if (window.lucide) {
          window.lucide.createIcons();
        }
      };
      document.head.appendChild(script);
    } else if (window.lucide) {
      window.lucide.createIcons();
    }
  }, []);

  const handleExportPDF = () => {
    setIsGenerating(true);
    const runExport = () => {
      const element = document.getElementById('report-content');
      const options = {
        margin: 0,
        filename: 'Caso_BancoChile_Seguridad_Inacap.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
      };
      window.html2pdf().set(options).from(element).save().then(() => {
        setIsGenerating(false);
      });
    };

    if (window.html2pdf) {
      runExport();
    } else {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
      script.onload = runExport;
      document.body.appendChild(script);
    }
  };

  return (
    <div className="bg-slate-100 min-h-screen p-4 md:p-10 font-sans">
      {/* Botón de exportación */}
      <div className="fixed top-4 right-4 z-50">
        <button 
          onClick={handleExportPDF}
          disabled={isGenerating}
          className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-full shadow-xl transition-all flex items-center gap-2 disabled:opacity-50"
        >
          <i data-lucide={isGenerating ? "loader-2" : "download"} className={isGenerating ? "animate-spin" : ""}></i>
          {isGenerating ? 'Generando...' : 'Descargar PDF'}
        </button>
      </div>

      {/* Contenido de la Infografía */}
      <main id="report-content" className="max-w-4xl mx-auto bg-white shadow-2xl rounded-lg overflow-hidden border border-slate-300">
        
        {/* Cabecera */}
        <header className="bg-slate-900 text-white p-10 border-b-4 border-red-600">
          <div className="flex items-center gap-2 text-red-500 mb-2 uppercase tracking-widest font-bold text-xs">
            <i data-lucide="shield-alert" className="w-4 h-4"></i>
            <span>Confidencial - Reporte de Incidente</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-4 uppercase">BANCO DE CHILE (2018) por Rubén el GOAt!</h1>
          <div className="flex flex-wrap gap-4 text-xs font-mono opacity-70">
            <span className="border border-white/30 px-2 py-1">TIPO: WIPER / SWIFT</span>
            <span className="border border-white/30 px-2 py-1">ORIGEN: GRUPO LAZARUS</span>
          </div>
        </header>

        <div className="p-8 md:p-12 space-y-12">
          
          {/* El Incidente */}
          <section>
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <i data-lucide="activity" className="text-red-600"></i>
              La Amenaza: KillDisk
            </h2>
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div className="bg-slate-50 p-6 rounded border-l-4 border-red-600">
                <p className="text-slate-700 leading-relaxed">
                  Utilizaron un <strong>Wiper</strong> para borrar el MBR de 9.500 equipos. Esta fue una <strong>técnica de distracción</strong> masiva para que el personal de ciberseguridad no notara las transacciones fraudulentas por US$10 millones.
                </p>
              </div>
              <div className="bg-slate-900 p-6 rounded-lg text-white space-y-4">
                <div className="flex justify-between border-b border-slate-700 pb-2 text-sm">
                  <span className="text-slate-400 uppercase">Monto Sustraído:</span>
                  <span className="text-red-500 font-bold">$10.000.000 USD</span>
                </div>
                <div className="flex justify-between border-b border-slate-700 pb-2 text-sm">
                  <span className="text-slate-400 uppercase">Infraestructura:</span>
                  <span className="font-bold">9.500 Terminales</span>
                </div>
                <div className="flex justify-between border-b border-slate-700 pb-2 text-sm">
                  <span className="text-slate-400 uppercase">Falla Crítica:</span>
                  <span className="font-bold">Segmentación Red</span>
                </div>
              </div>
            </div>
          </section>

          {/* Diagrama de Flujo */}
          <section className="bg-slate-100 p-8 rounded-xl border border-slate-200">
            <h3 className="text-lg font-bold mb-6 text-slate-800 text-center uppercase tracking-widest">Esquema Forense del Ataque</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="p-4 bg-white border border-slate-300 rounded shadow-sm">
                <i data-lucide="mail-warning" className="mx-auto mb-2 text-red-600"></i>
                <p className="text-xs font-bold uppercase">1. Phishing</p>
                <p className="text-[10px] text-slate-500">Infiltración inicial</p>
              </div>
              <div className="p-4 bg-white border border-slate-300 rounded shadow-sm scale-105 border-red-600">
                <i data-lucide="zap" className="mx-auto mb-2 text-red-600"></i>
                <p className="text-xs font-bold uppercase">2. Distracción</p>
                <p className="text-[10px] text-slate-500">Borrado de discos</p>
              </div>
              <div className="p-4 bg-white border border-slate-300 rounded shadow-sm">
                <i data-lucide="dollar-sign" className="mx-auto mb-2 text-green-600"></i>
                <p className="text-xs font-bold uppercase">3. Robo Swift</p>
                <p className="text-[10px] text-slate-500">Exfiltración a HK</p>
              </div>
            </div>
          </section>

          {/* Lecciones INACAP */}
          <section>
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <i data-lucide="book-open" className="text-blue-600"></i>
              Fundamentos de Seguridad
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-blue-50 border border-blue-100 rounded">
                <h4 className="font-black text-blue-900 text-xs uppercase mb-1">Segmentación Lógica</h4>
                <p className="text-xs text-blue-800">Aislar redes financieras de redes de usuario final.</p>
              </div>
              <div className="p-4 bg-blue-50 border border-blue-100 rounded">
                <h4 className="font-black text-blue-900 text-xs uppercase mb-1">Zero Trust</h4>
                <p className="text-xs text-blue-800">Verificar cada conexión, incluso dentro de la red corporativa.</p>
              </div>
            </div>
          </section>

        </div>

        <footer className="bg-slate-900 text-slate-500 p-8 text-center text-[10px] font-bold uppercase tracking-widest">
          Reporte Generado para Evaluación Académica • INACAP 2024
        </footer>
      </main>
    </div>
  );
};

export default App;
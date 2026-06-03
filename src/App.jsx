import { useState, useEffect, useRef } from 'react';
import CVForm from './components/CVForm';
import CVPreview from './components/CVPreview';
import TopBar from './components/TopBar';
import ScorePanel from './components/ScorePanel';
import { useReactToPrint } from 'react-to-print';
import { ZoomIn, ZoomOut, Maximize } from 'lucide-react';

const defaultData = {
  personalInfo: { fullName: '', jobTitle: '', email: '', phone: '', location: '', linkedin: '', photo: '' },
  summary: '',
  experience: [],
  education: [],
  skills: '',
  projects: []
};

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('artapage_cv');
    if (saved) return JSON.parse(saved);
    return defaultData;
  });

  const [template, setTemplate] = useState('classic'); // 'classic' or 'modern'
  const [zoom, setZoom] = useState(0.7); // default almost fit inside the panel
  const previewContainerRef = useRef(null);

  // Default "kelihatan semua" logic (fit to screen)
  const fitToScreen = () => {
    if (previewContainerRef.current) {
      const containerWidth = previewContainerRef.current.clientWidth;
      const windowHeight = window.innerHeight;
      
      // A4 at 96 DPI is approx 794px x 1123px
      const scaleW = (containerWidth - 40) / 794; 
      // Kurangi 160px untuk memberi ruang pada TopBar dan margin
      const scaleH = (windowHeight - 160) / 1123; 
      
      // Gunakan rasio terkecil agar seluruh halaman benar-benar muat di layar
      const scale = Math.min(scaleW, scaleH);
      setZoom(Math.min(Math.max(scale, 0.2), 1.5));
    }
  };

  useEffect(() => {
    if (!isLoading) {
      fitToScreen();
      window.addEventListener('resize', fitToScreen);
      return () => window.removeEventListener('resize', fitToScreen);
    }
  }, [isLoading]);

  useEffect(() => {
    localStorage.setItem('artapage_cv', JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    // Artificial delay to show skeleton for premium feel
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const updateData = (section, field, value) => {
    setData((prev) => ({
      ...prev,
      [section]: { ...prev[section], [field]: value }
    }));
  };

  const updateSection = (section, value) => {
    setData((prev) => ({ ...prev, [section]: value }));
  };

  const cvRef = useRef(null);
  
  const handlePrint = useReactToPrint({
    contentRef: cvRef,
    documentTitle: data.personalInfo.fullName ? `${data.personalInfo.fullName}_CV` : 'CV',
  });

  return (
    <div className="min-h-screen bg-transparent flex flex-col selection:bg-blue-200 selection:text-blue-900 transition-colors duration-500">
      <TopBar handlePrint={handlePrint} template={template} setTemplate={setTemplate} />
      
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col lg:flex-row gap-8">
        {/* Left Side: Form */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6">
          {isLoading ? (
            <div className="animate-pulse flex flex-col gap-6 h-full">
              <div className="bg-white/40 h-32 w-full rounded-3xl border border-white/50"></div>
              <div className="bg-white/40 flex-1 w-full rounded-3xl min-h-[500px] border border-white/50"></div>
            </div>
          ) : (
            <>
              <div className="transition-all hover:-translate-y-1 hover:shadow-lg rounded-3xl duration-300">
                <ScorePanel data={data} />
              </div>
              <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/60 overflow-hidden transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
                <CVForm data={data} updateData={updateData} updateSection={updateSection} />
              </div>
            </>
          )}
        </div>

        {/* Right Side: Preview */}
        <div className="w-full lg:w-1/2 flex flex-col gap-5 justify-start lg:h-[calc(100vh-120px)] lg:sticky top-24">
          
          {/* Zoom Controls */}
          <div className="flex items-center justify-center gap-1.5 bg-white/80 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/60 shadow-lg shadow-slate-200/50 mx-auto transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/60 hover:-translate-y-0.5">
            <button 
              onClick={() => setZoom(z => Math.max(z - 0.1, 0.3))}
              className="p-2 hover:bg-white hover:shadow-sm rounded-xl transition-all text-slate-500 hover:text-blue-600 active:scale-95"
              title="Zoom Out"
            >
              <ZoomOut size={18} />
            </button>
            <span className="text-sm font-semibold w-14 text-center text-slate-600 font-mono tracking-tight">{Math.round(zoom * 100)}%</span>
            <button 
              onClick={() => setZoom(z => Math.min(z + 0.1, 2.0))}
              className="p-2 hover:bg-white hover:shadow-sm rounded-xl transition-all text-slate-500 hover:text-blue-600 active:scale-95"
              title="Zoom In"
            >
              <ZoomIn size={18} />
            </button>
            <div className="w-px h-5 bg-slate-200 mx-2"></div>
            <button 
              onClick={fitToScreen}
              className="p-2 hover:bg-white hover:shadow-sm rounded-xl transition-all text-slate-500 hover:text-blue-600 active:scale-95 flex items-center gap-2"
              title="Fit to Screen"
            >
              <Maximize size={18} />
              <span className="text-xs font-medium pr-1">Fit</span>
            </button>
          </div>

          <div 
            ref={previewContainerRef}
            className="w-full flex-1 overflow-auto no-scrollbar shadow-[inset_0_2px_20px_rgba(0,0,0,0.03)] bg-slate-100/40 rounded-3xl relative flex justify-center items-start border border-slate-200/60"
          >
            {isLoading && (
              <div className="absolute inset-0 z-10 bg-transparent p-[20mm] flex items-center justify-center">
                <div className="animate-pulse space-y-8">
                  <div className="h-12 bg-gray-200/50 rounded-lg w-1/2 mx-auto"></div>
                  <div className="h-4 bg-gray-200/50 rounded w-1/3 mx-auto mt-4"></div>
                  <div className="space-y-4 mt-12">
                    <div className="h-6 bg-gray-200/50 rounded w-1/4"></div>
                    <div className="h-24 bg-gray-200/50 rounded w-full"></div>
                  </div>
                  <div className="space-y-4 mt-8">
                    <div className="h-6 bg-gray-200/50 rounded w-1/4"></div>
                    <div className="h-24 bg-gray-200/50 rounded w-full"></div>
                    <div className="h-24 bg-gray-200/50 rounded w-full"></div>
                  </div>
                </div>
              </div>
            )}
            
            <div 
              style={{ 
                transform: `scale(${zoom})`, 
                transformOrigin: 'top center',
                transition: 'transform 0.15s ease-out',
                width: '210mm',
                // Add some margin at bottom to allow scrolling past the end when scaled
                marginBottom: `${Math.max(0, (zoom - 1) * 297)}mm`
              }} 
              className="bg-white shadow-sm mt-4"
            >
              <CVPreview data={data} template={template} ref={cvRef} />
            </div>
          </div>
        </div>
      </div>

      {/* Footer Keren */}
      <footer className="w-full mt-10 py-8 border-t border-gray-200/80 bg-white/40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 flex flex-col items-center justify-center gap-2">
          <p className="text-gray-500 text-sm font-medium flex items-center gap-1.5">
            Dikembangkan dengan <span className="text-red-500 animate-pulse">❤️</span> oleh 
            <a href="https://artapage.biz.id" target="_blank" rel="noopener noreferrer" className="ml-1 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent font-bold hover:opacity-80 transition-all hover:scale-105">
              artapage.biz.id
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;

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
      // 210mm in pixels is roughly 794px at 96 DPI
      const scale = (containerWidth - 40) / 794; 
      setZoom(Math.min(Math.max(scale, 0.3), 1.5));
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
    content: () => cvRef.current,
    documentTitle: data.personalInfo.fullName ? `${data.personalInfo.fullName}_CV` : 'CV',
  });

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col font-sans selection:bg-blue-100 selection:text-blue-900">
      <TopBar handlePrint={handlePrint} template={template} setTemplate={setTemplate} />
      
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 flex flex-col lg:flex-row gap-6">
        {/* Left Side: Form */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6">
          {isLoading ? (
            <div className="animate-pulse flex flex-col gap-6 h-full">
              <div className="bg-gray-200/50 h-32 w-full rounded-2xl"></div>
              <div className="bg-gray-200/50 flex-1 w-full rounded-2xl min-h-[500px]"></div>
            </div>
          ) : (
            <>
              <ScorePanel data={data} />
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                <CVForm data={data} updateData={updateData} updateSection={updateSection} />
              </div>
            </>
          )}
        </div>

        {/* Right Side: Preview */}
        <div className="w-full lg:w-1/2 flex flex-col gap-4 justify-start lg:h-[calc(100vh-100px)] lg:sticky top-20">
          
          {/* Zoom Controls */}
          <div className="flex items-center justify-center gap-2 bg-white p-2 rounded-xl border border-gray-200 shadow-sm mx-auto">
            <button 
              onClick={() => setZoom(z => Math.max(z - 0.1, 0.3))}
              className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors text-gray-600"
              title="Zoom Out"
            >
              <ZoomOut size={18} />
            </button>
            <span className="text-sm font-medium w-12 text-center text-gray-600">{Math.round(zoom * 100)}%</span>
            <button 
              onClick={() => setZoom(z => Math.min(z + 0.1, 2.0))}
              className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors text-gray-600"
              title="Zoom In"
            >
              <ZoomIn size={18} />
            </button>
            <div className="w-px h-4 bg-gray-300 mx-1"></div>
            <button 
              onClick={fitToScreen}
              className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors text-gray-600"
              title="Fit to Screen"
            >
              <Maximize size={18} />
            </button>
          </div>

          <div 
            ref={previewContainerRef}
            className="w-full flex-1 overflow-auto no-scrollbar shadow-xl bg-gray-200 rounded-lg relative flex justify-center items-start border border-gray-200"
          >
            {isLoading && (
              <div className="absolute inset-0 z-10 bg-white p-[20mm]">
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
    </div>
  );
}

export default App;

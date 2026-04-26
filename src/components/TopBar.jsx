import { Download } from 'lucide-react';

export default function TopBar({ handlePrint, template, setTemplate }) {
  return (
    <div className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg leading-none">A</span>
          </div>
          <h1 className="font-bold text-xl text-gray-900 tracking-tight hidden sm:block">Artapage <span className="text-blue-600 font-medium">CV Maker</span></h1>
        </div>
        
        <div className="flex items-center gap-4">
          <select 
            value={template} 
            onChange={(e) => setTemplate(e.target.value)}
            className="text-sm bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 transition-shadow transition-colors"
          >
            <option value="classic">Classic Template</option>
            <option value="modern">Modern Clean</option>
          </select>
          
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            <Download size={16} />
            <span className="hidden sm:inline">Export PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}

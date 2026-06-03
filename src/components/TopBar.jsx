import { Download } from 'lucide-react';

export default function TopBar({ handlePrint, template, setTemplate }) {
  return (
    <div className="bg-white/70 backdrop-blur-xl border-b border-white/50 shadow-[0_4px_30px_rgba(0,0,0,0.03)] sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="Artapage Logo" className="h-9 w-auto object-contain drop-shadow-sm transition-transform hover:scale-105" />
          <h1 className="font-bold text-xl text-gray-900 tracking-tight hidden sm:block">artapage <span className="text-blue-600 font-medium">CV Maker</span></h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative group">
            <select
              value={template}
              onChange={(e) => setTemplate(e.target.value)}
              className="appearance-none text-sm font-medium bg-white/80 border border-gray-200/80 rounded-xl px-4 py-2.5 pr-10 outline-none focus:ring-2 focus:ring-blue-500/50 hover:border-blue-300 transition-all shadow-sm cursor-pointer text-gray-700"
            >
              <option value="classic">✨ Classic Template</option>
              <option value="modern">🚀 Modern Clean</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500 group-hover:text-blue-500 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>

          <button
            onClick={handlePrint}
            className="flex items-center gap-2 bg-gradient-to-r from-gray-900 to-gray-800 hover:from-gray-800 hover:to-gray-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
          >
            <Download size={16} className="animate-bounce-slight" />
            <span className="hidden sm:inline">Export PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}

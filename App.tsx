import React, { useState, useRef, useEffect } from 'react';
import html2canvas from 'html2canvas';
import { Controls } from './components/Controls';
import { A3Sheet, calculateTotalPages, calculateItemsPerPage } from './components/A3Sheet';
import { DataEntryModal } from './components/DataEntryModal';
import { HeaderConfig, QRConfig, SheetConfig } from './types';
import { generateSampleData } from './services/geminiService';
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Maximize, Move } from 'lucide-react';

// A3 Constants
const A3_WIDTH_MM = 297;
const A3_HEIGHT_MM = 420;
const MM_TO_PX = 3.7795275591; // 1mm = 96dpi / 25.4

const App: React.FC = () => {
  // Application State
  const [strings, setStrings] = useState<string[]>([]);
  const [headerConfig, setHeaderConfig] = useState<HeaderConfig>({
    title: 'THOYAM',
    logoUrl: null,
    logoHeightMm: 40
  });
  
  // Default to 50mm and 0mm gap as requested
  const [qrConfig, setQrConfig] = useState<QRConfig>({
    sizeMm: 50,
    gapMm: 0,
    showCuttingMarks: true,
    showTextLabel: true,
    showRoundedOutline: false
  });

  const [sheetConfig] = useState<SheetConfig>({
    paddingMm: 15,
    format: 'A3',
    orientation: 'portrait'
  });

  const [currentPage, setCurrentPage] = useState(0);
  const [zoom, setZoom] = useState(0.4); // Preview zoom
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  
  // Show setup modal on initial load
  const [isSetupOpen, setIsSetupOpen] = useState(true);

  // Pan state
  const [isPanning, setIsPanning] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const startPanRef = useRef({ x: 0, y: 0, scrollLeft: 0, scrollTop: 0 });

  const sheetRef = useRef<HTMLDivElement>(null);
  
  // Reset page when data changes
  const totalPages = calculateTotalPages(strings.length, qrConfig, headerConfig, sheetConfig);
  
  useEffect(() => {
    if (currentPage >= totalPages && totalPages > 0) {
      setCurrentPage(totalPages - 1);
    }
  }, [totalPages, currentPage]);

  // Auto-fit when setup closes or initially
  useEffect(() => {
    if (!isSetupOpen) {
      // Small timeout to allow layout to settle (sidebar close animation etc)
      const timer = setTimeout(() => {
        fitToScreen();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isSetupOpen]);

  const handleDownload = async () => {
    if (!sheetRef.current) return;
    
    // Create a high-quality capture
    try {
      const canvas = await html2canvas(sheetRef.current, {
        scale: 5, // Higher scale for HD print quality (approx 400dpi equivalent)
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff'
      });
      
      // Generate timestamp YYYYMMDD-HHMMSS
      const now = new Date();
      const timestamp = now.getFullYear().toString() +
        (now.getMonth() + 1).toString().padStart(2, '0') +
        now.getDate().toString().padStart(2, '0') + '-' +
        now.getHours().toString().padStart(2, '0') +
        now.getMinutes().toString().padStart(2, '0') +
        now.getSeconds().toString().padStart(2, '0');
      
      const fileNameBase = `QR_Sheet_Page_${currentPage + 1}_HD_${timestamp}`;

      const link = document.createElement('a');
      link.download = `${fileNameBase}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();

      // --- CSV Download ---
      // Get the data corresponding to the current page
      const itemsPerPage = calculateItemsPerPage(qrConfig, headerConfig, sheetConfig);
      const startIdx = currentPage * itemsPerPage;
      const pageData = strings.slice(startIdx, startIdx + itemsPerPage);

      if (pageData.length > 0) {
        // Create CSV Content
        const csvContent = "GUID\n" + pageData.join("\n");
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        
        const csvLink = document.createElement("a");
        csvLink.href = url;
        csvLink.download = `${fileNameBase}.csv`;
        csvLink.style.display = 'none';
        document.body.appendChild(csvLink);
        csvLink.click();
        
        document.body.removeChild(csvLink);
        URL.revokeObjectURL(url);
      }

    } catch (err) {
      console.error("Download failed:", err);
      alert("Failed to generate image. Please try again.");
    }
  };

  const handleGenerateAI = async (topic: string, count?: number) => {
    setIsGeneratingAI(true);
    try {
      // Default to 24 if count not specified, or use the count requested
      const requestCount = count || 24;
      const newStrings = await generateSampleData(topic, requestCount);
      setStrings(prev => [...prev, ...newStrings]);
    } catch (error) {
      alert("Failed to generate data using Gemini. Please check API Key configuration.");
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const fitToScreen = () => {
    if (scrollContainerRef.current) {
      const containerHeight = scrollContainerRef.current.clientHeight;
      const containerWidth = scrollContainerRef.current.clientWidth;
      
      const PADDING = 60; // Total padding around the sheet in pixels
      const availableH = containerHeight - PADDING;
      const availableW = containerWidth - PADDING;
      
      const sheetH = A3_HEIGHT_MM * MM_TO_PX;
      const sheetW = A3_WIDTH_MM * MM_TO_PX;
      
      const scaleH = availableH / sheetH;
      const scaleW = availableW / sheetW;
      
      // Use the smaller scale to ensure it fits entirely
      const optimalZoom = Math.min(scaleH, scaleW);
      
      setZoom(Math.max(0.1, Math.min(1.5, optimalZoom)));
    } else {
      setZoom(0.28); // Fallback
    }
  };

  // Pan Handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    setIsPanning(true);
    startPanRef.current = {
      x: e.clientX,
      y: e.clientY,
      scrollLeft: scrollContainerRef.current.scrollLeft,
      scrollTop: scrollContainerRef.current.scrollTop
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isPanning || !scrollContainerRef.current) return;
    e.preventDefault();
    const dx = e.clientX - startPanRef.current.x;
    const dy = e.clientY - startPanRef.current.y;
    scrollContainerRef.current.scrollLeft = startPanRef.current.scrollLeft - dx;
    scrollContainerRef.current.scrollTop = startPanRef.current.scrollTop - dy;
  };

  const handleMouseUp = () => {
    setIsPanning(false);
  };

  // Dimensions of the wrapper based on zoom
  const scaledWidth = A3_WIDTH_MM * MM_TO_PX * zoom;
  const scaledHeight = A3_HEIGHT_MM * MM_TO_PX * zoom;

  return (
    <div className="flex flex-col lg:flex-row h-screen overflow-hidden bg-gray-100 font-sans text-gray-900">
      
      <DataEntryModal 
        isOpen={isSetupOpen}
        onClose={() => setIsSetupOpen(false)}
        strings={strings}
        setStrings={setStrings}
        headerConfig={headerConfig}
        setHeaderConfig={setHeaderConfig}
        onGenerateAI={handleGenerateAI}
        isGeneratingAI={isGeneratingAI}
        qrConfig={qrConfig}
        sheetConfig={sheetConfig}
      />

      {/* Sidebar Controls */}
      <Controls
        strings={strings}
        setStrings={setStrings}
        headerConfig={headerConfig}
        setHeaderConfig={setHeaderConfig}
        qrConfig={qrConfig}
        setQrConfig={setQrConfig}
        sheetConfig={sheetConfig}
        onDownload={handleDownload}
        onGenerateAI={(topic) => handleGenerateAI(topic)}
        isGeneratingAI={isGeneratingAI}
        onOpenSetup={() => setIsSetupOpen(true)}
      />

      {/* Main Preview Area */}
      <main className="flex-1 relative flex flex-col h-full">
        {/* Toolbar */}
        <div className="bg-white border-b border-gray-200 p-3 flex justify-between items-center shadow-sm z-10">
           <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-600 hidden sm:inline">
                A3 Preview ({297}mm x {420}mm)
              </span>
              <div className="h-4 w-px bg-gray-300 hidden sm:block"></div>
              <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
                <button 
                  onClick={fitToScreen} 
                  className="p-1.5 hover:bg-gray-200 rounded text-gray-700 flex items-center gap-1"
                  title="Fit to Screen"
                >
                  <Maximize className="w-4 h-4" />
                  <span className="text-xs font-medium">Fit</span>
                </button>
                <div className="w-px h-4 bg-gray-300 mx-1"></div>
                <button onClick={() => setZoom(Math.max(0.1, zoom - 0.1))} className="p-1.5 hover:bg-gray-200 rounded"><ZoomOut className="w-4 h-4" /></button>
                <span className="text-xs w-12 text-center text-gray-900 font-medium">{Math.round(zoom * 100)}%</span>
                <button onClick={() => setZoom(Math.min(3.0, zoom + 0.1))} className="p-1.5 hover:bg-gray-200 rounded"><ZoomIn className="w-4 h-4" /></button>
              </div>
           </div>

           <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600 mr-2">
                Page {currentPage + 1} of {Math.max(1, totalPages)}
              </span>
              <button 
                disabled={currentPage === 0}
                onClick={() => setCurrentPage(c => c - 1)}
                className="p-2 border rounded hover:bg-gray-50 disabled:opacity-50 text-gray-700"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button 
                 disabled={currentPage >= totalPages - 1}
                 onClick={() => setCurrentPage(c => c + 1)}
                 className="p-2 border rounded hover:bg-gray-50 disabled:opacity-50 text-gray-700"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
           </div>
        </div>

        {/* Scrollable Canvas Area */}
        {/* NOTE: justify-center/items-center removed to avoid top-clipping of large scaled content. margin-auto on child handles centering. */}
        <div 
          ref={scrollContainerRef}
          className={`flex-1 overflow-auto bg-gray-200 flex p-8 relative ${isPanning ? 'cursor-grabbing' : 'cursor-grab'}`}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
           {/* Pan indicator overlay */}
           {!isPanning && zoom > 0.5 && (
              <div className="absolute top-4 right-4 bg-black/10 p-2 rounded-full pointer-events-none opacity-50 z-20">
                 <Move className="w-5 h-5 text-gray-700" />
              </div>
           )}

           {/* Sizing Wrapper: Sets the explicit size in the scroll flow so margin:auto works */}
           <div 
             className="m-auto relative bg-white shadow-2xl transition-all duration-200 ease-out"
             style={{
               width: `${scaledWidth}px`,
               height: `${scaledHeight}px`,
               flexShrink: 0 // Prevent flex shrinking
             }}
           >
              {/* Transform Wrapper: Scales the A3 sheet into the sizing wrapper */}
              <div 
                style={{ 
                  transform: `scale(${zoom})`, 
                  transformOrigin: 'top left',
                  width: `${A3_WIDTH_MM}mm`,
                  height: `${A3_HEIGHT_MM}mm`
                }}
              >
                 <A3Sheet
                   ref={sheetRef}
                   data={strings}
                   headerConfig={headerConfig}
                   qrConfig={qrConfig}
                   sheetConfig={sheetConfig}
                   pageIndex={currentPage}
                 />
              </div>
           </div>
        </div>
      </main>
    </div>
  );
};

export default App;
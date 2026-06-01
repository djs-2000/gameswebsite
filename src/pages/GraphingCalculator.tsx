import React from 'react';
import { LineChart, Maximize2 } from 'lucide-react';

const GraphingCalculator: React.FC = () => {
  return (
    <div className="space-y-6 flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <LineChart className="w-8 h-8 text-brand-primary" />
            Graphing Calculator
          </h1>
          <p className="text-slate-400 mt-1">Visualize equations and functions in real-time.</p>
        </div>
        <a
          href="https://www.desmos.com/calculator"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-brand-primary transition-colors"
        >
          <Maximize2 className="w-4 h-4" />
          Open Fullscreen
        </a>
      </div>

      <div className="flex-1 bg-slate-800 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl">
        <iframe
          src="https://www.desmos.com/calculator?embed"
          width="100%"
          height="100%"
          style={{ border: 'none' }}
          title="Desmos Graphing Calculator"
        />
      </div>
    </div>
  );
};

export default GraphingCalculator;

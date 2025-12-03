import React from 'react';
import { GlandType } from '../types';
import { Activity, Brain, Zap, Heart, Disc, Eye } from 'lucide-react';

interface GlandNavigationProps {
  selectedGland: GlandType;
  onSelect: (gland: GlandType) => void;
}

const GlandNavigation: React.FC<GlandNavigationProps> = ({ selectedGland, onSelect }) => {
  const glands = [
    { type: GlandType.HYPOTHALAMUS, icon: Brain, label: 'Hypothalamus' },
    { type: GlandType.PITUITARY, icon: Disc, label: 'Pituitary' },
    { type: GlandType.PINEAL, icon: Eye, label: 'Pineal' },
    { type: GlandType.THYROID, icon: Activity, label: 'Thyroid' },
    { type: GlandType.PARATHYROID, icon: Zap, label: 'Parathyroid' },
    { type: GlandType.ADRENAL, icon: Zap, label: 'Adrenals' },
    { type: GlandType.PANCREAS, icon: Activity, label: 'Pancreas' },
    { type: GlandType.GONADS, icon: Heart, label: 'Gonads' },
  ];

  return (
    <div className="bg-white border-r border-slate-200 w-full md:w-64 flex flex-col h-full overflow-y-auto">
      <div className="p-6 border-b border-slate-100">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <Activity className="text-teal-600" />
          EndoLearn
        </h2>
        <p className="text-xs text-slate-500 mt-1">Interactive Endocrine Map</p>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {glands.map((item) => (
          <button
            key={item.type}
            onClick={() => onSelect(item.type)}
            className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
              selectedGland === item.type
                ? 'bg-teal-50 text-teal-700 shadow-sm border border-teal-100'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <item.icon size={18} className={selectedGland === item.type ? 'text-teal-600' : 'text-slate-400'} />
            {item.label}
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-slate-100">
        <div className="text-xs text-slate-400 text-center">
          Powered by Gemini 2.5 Flash
        </div>
      </div>
    </div>
  );
};

export default GlandNavigation;
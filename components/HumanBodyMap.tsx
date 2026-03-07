import React, { useState } from 'react';
import { GlandType } from '../types';

interface HumanBodyMapProps {
  selectedGland: GlandType;
  onSelect: (gland: GlandType) => void;
}

const HumanBodyMap: React.FC<HumanBodyMapProps> = ({ selectedGland, onSelect }) => {
  const [hoveredGland, setHoveredGland] = useState<GlandType | null>(null);

  // Configuration for gland indicators
  const glandLocations = [
    { type: GlandType.PINEAL, cx: 100, cy: 35, r: 4, label: "Pineal" },
    { type: GlandType.HYPOTHALAMUS, cx: 100, cy: 45, r: 5, label: "Hypothalamus" },
    { type: GlandType.PITUITARY, cx: 100, cy: 55, r: 5, label: "Pituitary" },
    { type: GlandType.THYROID, cx: 100, cy: 95, r: 8, label: "Thyroid" },
    { type: GlandType.PARATHYROID, cx: 112, cy: 90, r: 3, label: "Parathyroid" },
    { type: GlandType.ADRENAL, cx: 85, cy: 210, r: 6, label: "Adrenal R" },
    { type: GlandType.ADRENAL, cx: 115, cy: 210, r: 6, label: "Adrenal L" },
    { type: GlandType.PANCREAS, cx: 105, cy: 235, r: 7, label: "Pancreas" },
    { type: GlandType.GONADS, cx: 85, cy: 310, r: 6, label: "Ovary R" },
    { type: GlandType.GONADS, cx: 115, cy: 310, r: 6, label: "Ovary L" },
    { type: GlandType.GONADS, cx: 100, cy: 340, r: 6, label: "Testes" },
  ];

  const glandDescriptions: Record<string, string> = {
    [GlandType.HYPOTHALAMUS]: "Regulates body temp, hunger, and controls the pituitary.",
    [GlandType.PITUITARY]: "The 'Master Gland' that controls other endocrine glands.",
    [GlandType.PINEAL]: "Regulates sleep-wake cycles via melatonin.",
    [GlandType.THYROID]: "Controls metabolism, energy, and growth.",
    [GlandType.PARATHYROID]: "Regulates calcium levels in the blood.",
    [GlandType.ADRENAL]: "Manages stress response (cortisol/adrenaline) and blood pressure.",
    [GlandType.PANCREAS]: "Regulates blood sugar levels via insulin and glucagon.",
    [GlandType.GONADS]: "Produces sex hormones for reproduction and development.",
  };

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center min-h-[500px] select-none">
      <div className="relative w-[200px] h-[500px]">
        <style>{`
          @keyframes breathe {
            0%, 100% { transform: scale(1); opacity: 0.3; }
            50% { transform: scale(1.2); opacity: 0.6; }
          }
          .animate-breathe {
            animation: breathe 3s ease-in-out infinite;
            transform-box: fill-box;
            transform-origin: center;
          }
        `}</style>
        <svg viewBox="0 0 200 500" className="w-full h-full drop-shadow-xl filter">
          <defs>
            <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="50%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Stylized Human Silhouette */}
          <path
            d="M100 20 
               C 125 20 135 35 135 60 
               C 135 80 125 90 120 95
               L 150 110 
               C 165 115 170 130 165 180 
               L 155 240 
               L 135 180 
               L 135 280 
               L 145 450 
               C 145 465 135 470 125 470
               L 110 470
               L 105 320
               L 95 320
               L 90 470
               L 75 470
               C 65 470 55 465 55 450
               L 65 280
               L 65 180
               L 45 240
               L 35 180
               C 30 130 35 115 50 110
               L 80 95
               C 75 90 65 80 65 60
               C 65 35 75 20 100 20 Z"
            fill="url(#bodyGradient)"
            stroke="#94a3b8"
            strokeWidth="2"
            className="opacity-90"
          />
          
          {/* Connection Lines for selected gland labels */}
          {glandLocations.filter(g => g.type === selectedGland).map((g, i) => (
             <line 
                key={`line-${i}`}
                x1={g.cx} y1={g.cy} 
                x2={g.cx > 100 ? 160 : 40} y2={g.cy} 
                stroke={selectedGland === g.type ? "#0d9488" : "transparent"} 
                strokeWidth="1"
                strokeDasharray="4"
                className="opacity-50 transition-all duration-300"
             />
          ))}

          {/* Gland Triggers */}
          {glandLocations.map((gland, index) => {
            const isSelected = selectedGland === gland.type;
            const isHovered = hoveredGland === gland.type;
            
            return (
              <g 
                key={index} 
                onClick={() => onSelect(gland.type)}
                onMouseEnter={() => setHoveredGland(gland.type)}
                onMouseLeave={() => setHoveredGland(null)}
                className="cursor-pointer transition-all duration-300 group"
              >
                {/* Pulse Animation for Selected */}
                {isSelected && (
                  <circle cx={gland.cx} cy={gland.cy} r={gland.r * 2} className="fill-teal-500 animate-breathe" />
                )}
                
                {/* Glow for Selected or Hovered */}
                {(isSelected || isHovered) && (
                   <circle cx={gland.cx} cy={gland.cy} r={gland.r * 1.5} className="fill-teal-400 opacity-30" />
                )}

                {/* Main Dot */}
                <circle
                  cx={gland.cx}
                  cy={gland.cy}
                  r={gland.r}
                  className={`transition-colors duration-300 ${
                    isSelected 
                      ? 'fill-teal-600 stroke-white stroke-2' 
                      : isHovered
                        ? 'fill-teal-500 stroke-teal-200'
                        : 'fill-slate-400 group-hover:fill-teal-400 stroke-slate-300'
                  }`}
                />
                
                {/* Invisible larger hit area for easier clicking */}
                <circle cx={gland.cx} cy={gland.cy} r={15} fill="transparent" />
              </g>
            );
          })}
        </svg>

        {/* Tooltip on Hover */}
        {hoveredGland && (
          <div 
            className="absolute z-50 pointer-events-none animate-in fade-in duration-200"
            style={{
              top: '10px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '180px'
            }}
          >
            <div className="bg-slate-800 text-white rounded-lg shadow-xl p-3 text-center border border-slate-700 backdrop-blur-sm bg-slate-900/90">
              <h4 className="font-bold text-sm text-teal-300 mb-1">{hoveredGland}</h4>
              <p className="text-xs text-slate-300 leading-snug">{glandDescriptions[hoveredGland] || "Endocrine gland"}</p>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-slate-800/90"></div>
            </div>
          </div>
        )}

        {/* Static Labels for Selected Context */}
        {glandLocations.map((gland, index) => {
           const isSelected = selectedGland === gland.type;
           // Hide static label if we are hovering over this specific gland to avoid overlap clutter
           const isHovered = hoveredGland === gland.type;
           
           if (!isSelected || isHovered) return null;
           
           const isRightSide = gland.cx > 100;
           
           return (
             <div 
                key={`label-${index}`}
                className={`absolute text-xs font-bold text-teal-700 bg-white/90 px-2 py-0.5 rounded shadow-sm border border-teal-100 pointer-events-none transition-opacity duration-300 opacity-100`}
                style={{
                  top: `${(gland.cy / 500) * 100}%`,
                  left: `${(gland.cx / 200) * 100}%`,
                  transform: `translate(${isRightSide ? '10px' : '-110%'}, -50%)`,
                  marginTop: '-2px'
                }}
             >
               {gland.type === GlandType.GONADS ? "Gonad" : gland.type.split(' ')[0]}
             </div>
           );
        })}
      </div>
      <p className="mt-4 text-xs text-slate-400 font-medium uppercase tracking-widest text-center">
        Interactive Body Map
      </p>
      <p className="text-[10px] text-slate-300 text-center">
        Hover for info • Click to select
      </p>
    </div>
  );
};

export default HumanBodyMap;
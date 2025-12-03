import React from 'react';
import { ViewMode, GlandData, GlandType } from '../types';
import { Droplet, ArrowRight, AlertTriangle, ShieldCheck, Activity, ArrowUpCircle, ArrowDownCircle, HelpCircle } from 'lucide-react';
import HumanBodyMap from './HumanBodyMap';

interface InfoPanelProps {
  data: GlandData | null;
  loading: boolean;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  selectedGland: GlandType;
  onSelect: (gland: GlandType) => void;
}

const InfoPanel: React.FC<InfoPanelProps> = ({ 
  data, 
  loading, 
  viewMode, 
  setViewMode, 
  selectedGland, 
  onSelect 
}) => {
  
  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex-1 flex flex-col gap-6 animate-pulse">
          <div className="h-8 bg-slate-200 rounded w-1/3"></div>
          <div className="h-32 bg-slate-200 rounded-lg w-full"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="h-48 bg-slate-200 rounded-lg"></div>
            <div className="h-48 bg-slate-200 rounded-lg"></div>
          </div>
        </div>
      );
    }

    if (!data) return <div className="text-center text-slate-500 py-10">Select a gland to start learning.</div>;

    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        {/* Header Section */}
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h1 className="text-3xl font-bold text-slate-800">{data.location}</h1>
            <div className="flex bg-white rounded-lg p-1 shadow-sm border border-slate-200 self-start md:self-auto">
              <button
                onClick={() => setViewMode(ViewMode.PHYSIOLOGY)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
                  viewMode === ViewMode.PHYSIOLOGY 
                  ? 'bg-teal-100 text-teal-700' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Physiology
              </button>
              <button
                onClick={() => setViewMode(ViewMode.PATHOLOGY)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
                  viewMode === ViewMode.PATHOLOGY 
                  ? 'bg-rose-100 text-rose-700' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Pathology
              </button>
            </div>
          </div>
          <div className="prose prose-slate max-w-none text-slate-600 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <p className="leading-relaxed">{data.overview}</p>
          </div>
        </div>

        {/* Dynamic Content based on Mode */}
        {viewMode === ViewMode.PHYSIOLOGY && (
          <div className="space-y-8">
            {/* Regulation Loop - Key Feature */}
            {data.regulationLoop && (
              <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                  <Activity size={100} />
                </div>
                <h3 className="text-lg font-semibold text-indigo-900 mb-3 flex items-center gap-2">
                  <Activity size={20} />
                  Homeostatic Regulation (Negative Feedback)
                </h3>
                <p className="text-indigo-800 text-sm leading-relaxed">{data.regulationLoop}</p>
              </div>
            )}

            {/* Hormones Grid */}
            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                <Droplet className="text-teal-500" />
                Hormones & Functions
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.hormones.map((h, i) => (
                  <div key={i} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-teal-700 bg-teal-50 px-3 py-1 rounded-full text-sm">{h.name}</span>
                    </div>
                    <div className="space-y-2 mt-3">
                      <div className="flex items-start gap-2 text-sm text-slate-600">
                        <ArrowRight size={16} className="mt-0.5 text-slate-400 shrink-0" />
                        <span><strong>Target:</strong> {h.target}</span>
                      </div>
                      <div className="flex items-start gap-2 text-sm text-slate-600">
                        <ShieldCheck size={16} className="mt-0.5 text-slate-400 shrink-0" />
                        <span>{h.function}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {viewMode === ViewMode.PATHOLOGY && (
          <div className="space-y-6">
             <div className="bg-amber-50 border border-amber-100 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-amber-900 mb-2 flex items-center gap-2">
                  <AlertTriangle size={20} />
                  Pathophysiology Overview
                </h3>
                <p className="text-amber-800 text-sm">
                  Endocrine diseases often result from the disruption of feedback loops, leading to either an excess (Hyper) or deficiency (Hypo) of hormones.
                </p>
              </div>

            <div className="grid grid-cols-1 gap-6">
              {data.diseases?.map((disease, i) => {
                let TypeIcon = HelpCircle;
                if (disease.type === 'Hyperfunction') TypeIcon = ArrowUpCircle;
                if (disease.type === 'Hypofunction') TypeIcon = ArrowDownCircle;

                return (
                  <div key={i} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <div className={`px-6 py-4 border-b border-slate-100 flex justify-between items-center ${
                      disease.type === 'Hyperfunction' ? 'bg-orange-50' : 
                      disease.type === 'Hypofunction' ? 'bg-blue-50' : 'bg-gray-50'
                    }`}>
                      <div className="flex items-center gap-2">
                         <TypeIcon 
                            size={20} 
                            className={
                              disease.type === 'Hyperfunction' ? 'text-orange-600' : 
                              disease.type === 'Hypofunction' ? 'text-blue-600' : 'text-slate-500'
                            } 
                          />
                        <h4 className="font-bold text-slate-800">{disease.name}</h4>
                      </div>
                      <span className={`text-xs font-semibold px-2 py-1 rounded uppercase tracking-wide ${
                        disease.type === 'Hyperfunction' ? 'text-orange-700 bg-orange-100' : 
                        disease.type === 'Hypofunction' ? 'text-blue-700 bg-blue-100' : 'text-gray-700 bg-gray-200'
                      }`}>
                        {disease.type}
                      </span>
                    </div>
                    <div className="p-6 grid md:grid-cols-2 gap-6">
                      <div>
                        <h5 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Mechanism</h5>
                        <p className="text-sm text-slate-700 leading-relaxed">{disease.mechanism}</p>
                      </div>
                      <div>
                        <h5 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Common Symptoms</h5>
                        <ul className="text-sm text-slate-700 space-y-1">
                          {disease.symptoms.map((symptom, k) => (
                            <li key={k} className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                              {symptom}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col lg:flex-row h-full overflow-hidden bg-slate-50/50">
      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-6 md:p-8 order-2 lg:order-1">
        <div className="max-w-4xl mx-auto">
          {renderContent()}
        </div>
      </div>

      {/* Interactive Map Side Panel */}
      <div className="w-full lg:w-80 bg-white border-b lg:border-b-0 lg:border-l border-slate-200 order-1 lg:order-2 shrink-0 flex flex-col">
         <div className="p-4 border-b border-slate-100 lg:hidden text-center bg-slate-50">
            <span className="text-xs font-bold text-slate-500 uppercase">Interactive Map</span>
         </div>
         <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 flex items-center justify-center bg-slate-50/30">
            <HumanBodyMap selectedGland={selectedGland} onSelect={onSelect} />
         </div>
      </div>
    </div>
  );
};

export default InfoPanel;
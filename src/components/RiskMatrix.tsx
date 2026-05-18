import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface Risk {
  description: string;
  impact: 'low' | 'medium' | 'high';
  probability?: 'low' | 'medium' | 'high';
}

interface RiskMatrixProps {
  risks: Risk[];
}

export const RiskMatrix: React.FC<RiskMatrixProps> = ({ risks }) => {
  const levels = ['low', 'medium', 'high'];
  
  const getCellColor = (prob: string, imp: string) => {
    const pIdx = levels.indexOf(prob);
    const iIdx = levels.indexOf(imp);
    const score = pIdx + iIdx;
    
    if (score >= 4) return 'bg-red-500 text-white';
    if (score >= 3) return 'bg-orange-500 text-white';
    if (score >= 2) return 'bg-yellow-400 text-navy-900';
    return 'bg-emerald-400 text-navy-900';
  };

  const matrixData: { [key: string]: Risk[] } = {};
  risks.forEach(risk => {
    const key = `${risk.probability || 'medium'}-${risk.impact}`;
    if (!matrixData[key]) matrixData[key] = [];
    matrixData[key].push(risk);
  });

  return (
    <div className="bg-brand-navy p-6 rounded-3xl border border-white/10 shadow-2xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 bg-brand-red/20 rounded-xl text-brand-red">
          <AlertTriangle className="w-4 h-4" />
        </div>
        <h3 className="text-xs font-bold text-white uppercase tracking-widest">Matriz de Riscos & Issues</h3>
      </div>

      <div className="relative">
        {/* Y Axis Label */}
        <div className="absolute -left-8 top-1/2 -translate-y-1/2 -rotate-90 text-[8px] font-black text-white/20 uppercase tracking-widest">
          Impacto
        </div>
        
        <div className="grid grid-cols-3 gap-1.5 ml-4">
          {levels.slice().reverse().map((impact) => (
            <React.Fragment key={impact}>
              {levels.map((prob) => {
                const cellRisks = matrixData[`${prob}-${impact}`] || [];
                return (
                  <div 
                    key={`${prob}-${impact}`}
                    className={`aspect-square rounded-xl p-2 flex flex-wrap gap-1 items-center justify-center transition-transform hover:scale-105 cursor-default ${getCellColor(prob, impact)} bg-opacity-90 backdrop-blur-sm`}
                  >
                    {cellRisks.map((_, i) => (
                      <div key={i} className="w-2 h-2 rounded-full bg-white shadow-sm animate-pulse" />
                    ))}
                    {cellRisks.length > 0 && (
                      <span className="text-[10px] font-black absolute bottom-1 right-2 opacity-50">{cellRisks.length}</span>
                    )}
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>

        {/* X Axis Label */}
        <div className="text-center mt-3 text-[8px] font-black text-white/20 uppercase tracking-widest ml-4">
          Probabilidade
        </div>
      </div>
      
      <div className="mt-6 flex justify-between px-4">
        {['BAIXA', 'MÉDIA', 'ALTA'].map(l => (
          <span key={l} className="text-[7px] font-black text-white/30 uppercase tracking-tighter">{l}</span>
        ))}
      </div>
    </div>
  );
};

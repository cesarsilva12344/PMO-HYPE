'use client';

import React, { useState } from 'react';
import { ShieldAlert, Info, Plus } from 'lucide-react';

export interface RiskItem {
  id: string;
  code: string; // Ex: R1, R2
  description: string;
  mitigation: string;
  probability: number; // 1 a 5
  impact: number; // 1 a 5
}

interface RiskMatrix5x5Props {
  risks?: RiskItem[];
  onAddRisk?: (probability: number, impact: number) => void;
  onSelectRisk?: (risk: RiskItem) => void;
  readOnly?: boolean;
}

// Escalas da matriz
const LABELS = ['MUITO BAIXO', 'BAIXO', 'MÉDIO', 'ALTO', 'MUITO ALTO'];

// Retorna a cor da célula com base na probabilidade e impacto (multiplicação)
const getCellBg = (prob: number, imp: number) => {
  const score = prob * imp;
  if (score <= 4) return 'bg-emerald-500/20 hover:bg-emerald-500/30 border-emerald-500/30 text-emerald-400';
  if (score <= 9) return 'bg-amber-500/20 hover:bg-amber-500/30 border-amber-500/30 text-amber-400';
  if (score <= 14) return 'bg-orange-500/20 hover:bg-orange-500/30 border-orange-500/30 text-orange-400';
  return 'bg-rose-500/20 hover:bg-rose-500/30 border-rose-500/30 text-rose-400';
};

const getScoreLabel = (score: number) => {
  if (score <= 4) return { text: 'BAIXO', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' };
  if (score <= 9) return { text: 'MÉDIO', color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' };
  if (score <= 14) return { text: 'ALTO', color: 'text-orange-400 bg-orange-500/10 border-orange-500/20' };
  return { text: 'CRÍTICO', color: 'text-rose-400 bg-rose-500/10 border-rose-500/20' };
};

export default function RiskMatrix5x5({
  risks = [],
  onAddRisk,
  onSelectRisk,
  readOnly = false
}: RiskMatrix5x5Props) {
  const [hoveredCell, setHoveredCell] = useState<{ prob: number; imp: number } | null>(null);
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  // Mapeia riscos por célula
  const getRisksInCell = (prob: number, imp: number) => {
    return risks.filter(r => r.probability === prob && r.impact === imp);
  };

  return (
    <div className="bg-[#0f172a] border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col gap-6 w-full select-none text-white">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-rose-500/10 rounded-2xl text-rose-400 border border-rose-500/20">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-200">Matriz de Criticidade 5x5</h3>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Análise de Probabilidade x Impacto</p>
          </div>
        </div>

        {/* Legenda simples */}
        <div className="flex items-center gap-2 text-[10px] font-bold">
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-emerald-500/20 border border-emerald-500/30 rounded-sm"></span> BAIXO</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-amber-500/20 border border-amber-500/30 rounded-sm"></span> MÉDIO</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-orange-500/20 border border-orange-500/30 rounded-sm"></span> ALTO</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-rose-500/20 border border-rose-500/30 rounded-sm"></span> CRÍTICO</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-center justify-center">
        {/* Eixo Vertical (Probabilidade) */}
        <div className="flex-1 w-full max-w-[480px]">
          <div className="grid grid-cols-12 gap-2">
            
            {/* Eixo Y Label */}
            <div className="col-span-1 flex flex-col items-center justify-between py-8">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest select-none origin-center -rotate-90 whitespace-nowrap -translate-y-8">
                PROBABILIDADE
              </span>
            </div>

            {/* Matrix Grid */}
            <div className="col-span-11 flex flex-col gap-1.5">
              {/* Grid 5x5 */}
              {Array.from({ length: 5 }).map((_, rIndex) => {
                const probValue = 5 - rIndex; // De 5 (topo) a 1 (base)
                return (
                  <div key={probValue} className="flex gap-1.5 items-center">
                    {/* Probabilidade Label do número */}
                    <span className="w-6 text-[10px] font-bold text-slate-500 text-right select-none pr-1">
                      {probValue}
                    </span>

                    {/* Linha das Células */}
                    <div className="flex-1 grid grid-cols-5 gap-1.5">
                      {Array.from({ length: 5 }).map((_, cIndex) => {
                        const impValue = cIndex + 1; // De 1 (esquerda) a 5 (direita)
                        const cellRisks = getRisksInCell(probValue, impValue);
                        const isHovered = hoveredCell?.prob === probValue && hoveredCell?.imp === impValue;
                        const cellBg = getCellBg(probValue, impValue);

                        return (
                          <div
                            key={impValue}
                            onMouseEnter={() => setHoveredCell({ prob: probValue, imp: impValue })}
                            onMouseLeave={() => setHoveredCell(null)}
                            onClick={() => {
                              if (!readOnly && onAddRisk && cellRisks.length === 0) {
                                onAddRisk(probValue, impValue);
                              }
                            }}
                            className={`aspect-square rounded-xl border flex flex-wrap items-center justify-center p-1.5 gap-1 relative cursor-pointer transition-all duration-200 shadow-inner ${cellBg} ${
                              isHovered ? 'scale-[1.03] shadow-md z-10' : ''
                            }`}
                          >
                            {/* Bolinhas dos Riscos */}
                            {cellRisks.map((risk) => (
                              <div
                                key={risk.id}
                                onMouseEnter={(e) => {
                                  e.stopPropagation();
                                  setActiveTooltip(risk.id);
                                }}
                                onMouseLeave={() => setActiveTooltip(null)}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (onSelectRisk) onSelectRisk(risk);
                                }}
                                className="w-7 h-7 bg-slate-900 border border-slate-700/80 rounded-full flex items-center justify-center text-[10px] font-black text-white hover:scale-115 hover:border-blue-400 active:scale-95 transition-all shadow-md relative group/dot"
                              >
                                {risk.code}

                                {/* Tooltip Dinâmico */}
                                {activeTooltip === risk.id && (
                                  <div className="absolute bottom-9 left-1/2 -translate-x-1/2 w-48 bg-slate-950 border border-slate-800 p-3 rounded-xl shadow-2xl text-left z-50 pointer-events-none">
                                    <div className="flex justify-between items-center mb-1">
                                      <span className="text-[10px] font-black text-rose-400 tracking-wider">{risk.code}</span>
                                      <span className={`text-[8px] font-extrabold px-1.5 py-0.5 rounded border ${
                                        getScoreLabel(risk.probability * risk.impact).color
                                      }`}>
                                        {getScoreLabel(risk.probability * risk.impact).text}
                                      </span>
                                    </div>
                                    <p className="text-xs font-bold text-slate-100 line-clamp-2 leading-snug">{risk.description}</p>
                                    {risk.mitigation && (
                                      <div className="mt-1.5 pt-1.5 border-t border-slate-800">
                                        <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">AÇÃO</p>
                                        <p className="text-[10px] text-slate-400 font-medium line-clamp-2">{risk.mitigation}</p>
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                            ))}

                            {/* Ícone de Adicionar Risco no Hover */}
                            {!readOnly && cellRisks.length === 0 && isHovered && (
                              <Plus className="w-4 h-4 text-white/50 animate-pulse" />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              {/* Linha das Labels do Eixo X */}
              <div className="flex gap-1.5 items-center">
                <span className="w-6 pr-1"></span>
                <div className="flex-1 grid grid-cols-5 gap-1.5 text-center mt-1">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <span key={index} className="text-[10px] font-bold text-slate-500">
                      {index + 1}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Eixo X Label */}
          <div className="text-center mt-4">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest select-none">
              IMPACTO
            </span>
          </div>
        </div>

        {/* Painel lateral de Detalhes dos Riscos */}
        <div className="w-full lg:w-64 bg-slate-900/40 border border-slate-800/80 rounded-2xl p-4 flex flex-col gap-3 min-h-[220px]">
          <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-800 pb-2">
            <Info className="w-3.5 h-3.5" /> Quadro Geral de Ações
          </h4>
          <div className="flex-1 overflow-y-auto max-h-[200px] pr-1 space-y-2">
            {risks.length > 0 ? (
              risks.map((risk) => {
                const score = risk.probability * risk.impact;
                const badge = getScoreLabel(score);
                return (
                  <div
                    key={risk.id}
                    onClick={() => onSelectRisk && onSelectRisk(risk)}
                    className="p-2.5 bg-slate-950/40 hover:bg-slate-950 border border-slate-800 hover:border-slate-700/80 rounded-xl flex items-center justify-between gap-3 cursor-pointer transition-all duration-200"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className="text-[10px] font-black text-slate-300">{risk.code}</span>
                        <span className={`text-[8px] font-bold px-1 rounded ${badge.color}`}>
                          {badge.text}
                        </span>
                      </div>
                      <p className="text-[11px] font-semibold text-slate-400 truncate leading-none">
                        {risk.description}
                      </p>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-4">
                <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">Nenhum risco plotado</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

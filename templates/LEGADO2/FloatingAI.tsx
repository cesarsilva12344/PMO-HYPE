import React from 'react';
import { Send, X, MessageSquare, Sparkles, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";
import { Project } from '../types';

interface FloatingAIProps {
  projects: Project[];
}

export function FloatingAI({ projects }: FloatingAIProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [message, setMessage] = React.useState('');
  const [chat, setChat] = React.useState<{ role: 'user' | 'ai', text: string }[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);

  const handleSend = async () => {
    if (!message.trim() || isLoading) return;
    
    const userMsg = { role: 'user' as const, text: message };
    setChat(prev => [...prev, userMsg]);
    setMessage('');
    setIsLoading(true);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const systemInstruction = `
        Você é o "H.AI", o assistente inteligente do PMO Hype.
        Sua principal regra é: Você SÓ pode responder perguntas baseadas nos projetos do portfólio fornecido abaixo.
        
        VOCÊ TEM AUTONOMIA PARA:
        1. Perguntar detalhes faltantes se o usuário quiser criar um documento (Kick-Off ou Status Report).
        2. "Criar o documento" usando as ferramentas fornecidas quando tiver informações suficientes.
        
        Se o usuário pedir para "gerar um Kick-Off para o projeto X", você deve:
        - Verificar se o projeto X existe no portfólio.
        - Se faltarem informações essenciais (objetivos, stakeholders, etc), PERGUNTE ao usuário.
        - Se tiver o suficiente, chame a ferramenta 'create_document'.

        Portfólio de Projetos Atual:
        ${JSON.stringify(projects, null, 2)}
        
        Responda em Português do Brasil, de forma profissional, executiva e concisa.
      `;

      const tools = [
        {
          functionDeclarations: [
            {
              name: "create_document",
              description: "Prepara os dados para criação de um documento (Kick-Off ou Status Report) e abre o formulário correspondente.",
              parameters: {
                type: "object",
                properties: {
                  type: {
                    type: "string",
                    enum: ["kick_off", "status_report"],
                    description: "O tipo de documento a ser criado."
                  },
                  data: {
                    type: "object",
                    description: "Os dados detalhados para preencher o documento.",
                    properties: {
                      projectName: { type: "string" },
                      clientName: { type: "string" },
                      objective: { type: "string" },
                      pmName: { type: "string" }
                    }
                  }
                },
                required: ["type", "data"]
              }
            }
          ]
        }
      ];

      const contents = [
        ...chat.map(m => ({ 
          role: m.role === 'user' ? 'user' : 'model', 
          parts: [{ text: m.text }] 
        })),
        { role: 'user', parts: [{ text: message }] }
      ];

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents,
        config: {
          systemInstruction,
          tools
        }
      });
      
      const calls = response.functionCalls;
      if (calls && calls.length > 0) {
        for (const call of calls) {
          if (call.name === "create_document") {
            const args = call.args as any;
            
            setChat(prev => [...prev, { 
              role: 'ai' as const, 
              text: `Preparei o rascunho do ${args.type === 'kick_off' ? 'Kick-Off' : 'Status Report'} para o projeto ${args.data.projectName}. O formulário foi aberto para sua revisão.`
            }]);
            
            window.dispatchEvent(new CustomEvent('ai_create_document', { detail: args }));
          }
        }
      } else {
        const aiText = response.text || 'Desculpe, não consegui processar sua resposta.';
        setChat(prev => [...prev, { 
          role: 'ai' as const, 
          text: aiText
        }]);
      }
    } catch (error) {
      console.error("Erro AI:", error);
      setChat(prev => [...prev, { 
        role: 'ai' as const, 
        text: 'Desculpe, estou com dificuldades técnicas agora. Por favor, tente novamente em instantes.' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-brand-navy text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95 z-50 group overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-navy to-brand-cyan group-hover:opacity-80 transition-opacity"></div>
        <span className="relative z-10 text-xl font-black">H.AI</span>
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-500 border-2 border-white rounded-full"></div>
      </button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-28 right-8 w-96 max-h-[600px] bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-brand-cyan/20 rounded-xl border border-brand-cyan/30">
                  <Sparkles size={20} className="text-brand-cyan" />
                </div>
                <div>
                  <h3 className="font-bold text-brand-cyan">PMO Hype Assistent</h3>
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest font-black">Online & Sincronizado</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/10 rounded-xl transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50 min-h-[300px]">
              {chat.length === 0 ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mx-auto shadow-sm text-brand-navy">
                    <MessageSquare size={24} />
                  </div>
                  <p className="text-sm text-slate-500 px-6">
                    Olá! Sou a inteligência unificada do seu PMO. Como posso ajudar com seus projetos hoje?
                  </p>
                </div>
              ) : (
                <>
                  {chat.map((msg, idx) => (
                    <div key={idx} className={cn(
                      "flex flex-col max-w-[85%]",
                      msg.role === 'user' ? "ml-auto items-end" : "mr-auto items-start"
                    )}>
                      <div className={cn(
                        "p-3 rounded-2xl text-sm shadow-sm",
                        msg.role === 'user' 
                          ? "bg-brand-navy text-white rounded-br-none" 
                          : "bg-white text-slate-900 border border-slate-200 rounded-bl-none"
                      )}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex mr-auto items-start max-w-[85%]">
                      <div className="bg-white p-3 rounded-2xl rounded-bl-none border border-slate-200 shadow-sm">
                        <Loader2 size={16} className="animate-spin text-brand-cyan" />
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 bg-white border-t border-slate-100 flex gap-2">
              <input 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={isLoading ? "H.AI está pensando..." : "Pergunte sobre o portfólio..."}
                disabled={isLoading}
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-brand-navy transition-colors disabled:opacity-50"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading || !message.trim()}
                className="p-2 bg-brand-navy text-white rounded-xl hover:bg-brand-navy/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? <Loader2 size={20} className="animate-spin" /> : <Send size={20} />}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

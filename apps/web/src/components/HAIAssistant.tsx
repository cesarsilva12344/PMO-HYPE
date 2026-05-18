'use client';

import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, Sparkles, AlertCircle, HelpCircle } from 'lucide-react';
import api from '../lib/api';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function HAIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [history, setHistory] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Olá! Sou o **H.AI**, assistente inteligente de Governança da **Neohype**. Como posso apoiar você nas auditorias de conformidade de projetos, metodologias de PMO ou alinhamento com as diretrizes do grupo hoje?'
    }
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestionPrompts = [
    { label: '🏢 Unidades de Negócio (BUs)', query: 'Quais são as BUs da Neohype?' },
    { label: '🎯 Posicionamento e Slogan', query: 'Qual o slogan e posicionamento oficial?' },
    { label: '🔗 Links Oficiais de Marca', query: 'Me passe os links oficiais da marca.' },
    { label: '🛡️ SOX, LGPD & Auditorias', query: 'Como funciona a auditoria e governança SOX/LGPD?' }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [history, isOpen]);

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || message;
    if (!text.trim() || loading) return;

    if (!textToSend) {
      setMessage('');
    }

    const newUserMsg: Message = { role: 'user', content: text };
    setHistory((prev) => [...prev, newUserMsg]);
    setLoading(true);

    try {
      // Filtrar histórico para o formato do NestJS
      const apiHistory = history.map(h => ({
        role: h.role,
        content: h.content
      }));

      const res = await api.post('/ai/chat', {
        message: text,
        history: apiHistory
      });

      const reply: string = res.data.response;
      setHistory((prev) => [...prev, { role: 'assistant', content: reply }]);
    } catch (err) {
      console.error('Erro na chamada H.AI Assistant:', err);
      setHistory((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'Desculpe, ocorreu uma instabilidade de conexão com o servidor de governança. Por favor, tente novamente.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSendRef = useRef(handleSend);
  useEffect(() => {
    handleSendRef.current = handleSend;
  });

  useEffect(() => {
    const handleExternalSend = (e: Event) => {
      const customEvent = e as CustomEvent<{ text: string }>;
      if (customEvent.detail && customEvent.detail.text) {
        setIsOpen(true);
        setTimeout(() => {
          handleSendRef.current(customEvent.detail.text);
        }, 100);
      }
    };
    window.addEventListener('hai-assistant-send', handleExternalSend);
    return () => {
      window.removeEventListener('hai-assistant-send', handleExternalSend);
    };
  }, []);

  const renderMessageContent = (content: string) => {
    // Parser simples de markdown para negrito e links
    const lines = content.split('\n');
    return lines.map((line, idx) => {
      let element = line;
      // Tratar links markdown [texto](url)
      const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
      const parts = [];
      let lastIndex = 0;
      let match;

      while ((match = linkRegex.exec(line)) !== null) {
        // Texto antes do link
        if (match.index > lastIndex) {
          parts.push(line.substring(lastIndex, match.index));
        }
        // Elemento link
        parts.push(
          <a
            key={match[2]}
            href={match[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 font-semibold underline break-all transition-colors"
          >
            {match[1]}
          </a>
        );
        lastIndex = linkRegex.lastIndex;
      }

      if (lastIndex < line.length) {
        parts.push(line.substring(lastIndex));
      }

      // Tratar negrito **texto**
      let parsedLine: React.ReactNode = parts.length > 0 ? parts : line;
      if (typeof parsedLine === 'string') {
        const boldRegex = /\*\*([^*]+)\*\*/g;
        const boldParts = [];
        let bLastIdx = 0;
        let bMatch;

        while ((bMatch = boldRegex.exec(parsedLine)) !== null) {
          if (bMatch.index > bLastIdx) {
            boldParts.push(parsedLine.substring(bLastIdx, bMatch.index));
          }
          boldParts.push(
            <strong key={bMatch[1]} className="text-white font-bold">
              {bMatch[1]}
            </strong>
          );
          bLastIdx = boldRegex.lastIndex;
        }

        if (bLastIdx < parsedLine.length) {
          boldParts.push(parsedLine.substring(bLastIdx));
        }
        parsedLine = boldParts.length > 0 ? boldParts : parsedLine;
      } else {
        // Se já for array de elementos (links), parsear negritos nas strings internas
        parsedLine = parts.map((part, pIdx) => {
          if (typeof part === 'string') {
            const boldRegex = /\*\*([^*]+)\*\*/g;
            const boldParts = [];
            let bLastIdx = 0;
            let bMatch;

            while ((bMatch = boldRegex.exec(part)) !== null) {
              if (bMatch.index > bLastIdx) {
                boldParts.push(part.substring(bLastIdx, bMatch.index));
              }
              boldParts.push(
                <strong key={bMatch[1]} className="text-white font-bold">
                  {bMatch[1]}
                </strong>
              );
              bLastIdx = boldRegex.lastIndex;
            }

            if (bLastIdx < part.length) {
              boldParts.push(part.substring(bLastIdx));
            }
            return boldParts.length > 0 ? <React.Fragment key={pIdx}>{boldParts}</React.Fragment> : part;
          }
          return part;
        });
      }

      return (
        <p key={idx} className={line.trim() === '' ? 'h-3' : 'mb-2 text-sm leading-relaxed'}>
          {parsedLine}
        </p>
      );
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className="w-[420px] h-[580px] mb-4 bg-slate-900/90 backdrop-blur-xl border border-slate-700/60 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="p-5 bg-gradient-to-r from-blue-600/35 to-purple-600/35 border-b border-slate-700/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-white text-sm">H.AI Assistant</span>
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                </div>
                <span className="text-[10px] text-slate-400 font-medium">Neohype Brand & Governance AI</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-slate-800/80 rounded-xl text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 custom-scrollbar">
            {history.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-3 max-w-[85%] ${
                  msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''
                }`}
              >
                {msg.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-4 h-4 text-blue-400" />
                  </div>
                )}
                <div
                  className={`p-3.5 rounded-2xl ${
                    msg.role === 'user'
                      ? 'bg-blue-600 text-white rounded-tr-none'
                      : 'bg-slate-800/60 border border-slate-700/40 text-slate-300 rounded-tl-none shadow-sm'
                  }`}
                >
                  {renderMessageContent(msg.content)}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex gap-3 max-w-[80%]">
                <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center flex-shrink-0 animate-pulse">
                  <Sparkles className="w-4 h-4 text-blue-400" />
                </div>
                <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/40 text-slate-300 rounded-tl-none flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions */}
          {history.length <= 2 && !loading && (
            <div className="px-5 py-2.5 bg-slate-900/50 border-t border-slate-800/40">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-2">Perguntas Frequentes:</span>
              <div className="flex flex-wrap gap-2">
                {suggestionPrompts.map((s, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(s.query)}
                    className="text-[11px] px-3 py-1.5 rounded-full bg-slate-800/60 hover:bg-blue-600/15 border border-slate-700/50 hover:border-blue-500/40 text-slate-400 hover:text-blue-300 transition-all text-left duration-200"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="p-4 bg-slate-900/80 border-t border-slate-800/70 flex gap-2.5 items-center">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Pergunte sobre governança, marcas, SOX..."
              className="flex-1 bg-slate-800/55 hover:bg-slate-800/85 focus:bg-slate-800 border border-slate-700/45 focus:border-blue-500/60 rounded-2xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all duration-200"
              disabled={loading}
            />
            <button
              onClick={() => handleSend()}
              disabled={loading || !message.trim()}
              className="p-3 rounded-2xl bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 text-white disabled:text-slate-600 shadow-lg shadow-blue-600/20 disabled:shadow-none hover:shadow-blue-500/35 transition-all duration-200"
            >
              <Send className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      )}

      {/* Floating Button Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-xl shadow-blue-600/20 hover:shadow-blue-500/40 flex items-center justify-center transition-all duration-300 transform hover:scale-105"
        title="Assistente de Governança H.AI"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </button>
    </div>
  );
}

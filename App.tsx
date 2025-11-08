import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { GoogleGenAI, Chat } from '@google/genai';
import { Message, Source } from './types';
import Header from './components/Header';
import ChatInput from './components/ChatInput';
import ChatMessage from './components/ChatMessage';
import ExamplePrompts from './components/ExamplePrompts';
import ChecklistModal from './components/ChecklistModal';
import FilterPanel from './components/FilterPanel';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [chat, setChat] = useState<Chat | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [isChecklistOpen, setIsChecklistOpen] = useState(false);
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [filters, setFilters] = useState({
    keyword: '',
    role: 'all' as 'all' | 'user' | 'model',
    startDate: '',
    endDate: '',
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const initChat = () => {
      try {
        if (!process.env.API_KEY) {
          throw new Error("API_KEY environment variable not set");
        }
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const chatSession = ai.chats.create({
          model: 'gemini-2.5-flash',
          config: {
            systemInstruction: "You are an expert financial advisor specializing in Indian taxation. Your audience is a complete beginner who has never filed taxes before. Provide clear, simple, step-by-step guidance. Use public domain information and Google Search to ensure your information is up-to-date and accurate for the current financial year. Break down complex terms and processes. Always cite your sources provided by the search tool.",
            tools: [{ googleSearch: {} }],
          },
        });
        setChat(chatSession);
        setMessages([
          {
            id: Date.now().toString(),
            role: 'model',
            text: "Hello! I am your personal Indian Tax Guide. I can help you understand income tax, deductions, and how to file your returns. What would you like to know? For example, you can ask 'What are the most common deductions for a salaried employee?'",
          },
        ]);
      } catch (e) {
        console.error(e);
        setError("Failed to initialize the AI chat. Please check the API key and refresh the page.");
      }
    };
    initChat();
  }, []);

  const handleSendMessage = useCallback(async () => {
    if (!input.trim() || isLoading || !chat) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
    };
    setMessages((prev) => [...prev, userMessage]);
    const textToSend = input;
    setInput('');
    setIsLoading(true);
    setError(null);

    try {
      const response = await chat.sendMessage({ message: textToSend });

      const modelText = response.text;
      const groundingMetadata = response.candidates?.[0]?.groundingMetadata;
      const sources: Source[] = groundingMetadata?.groundingChunks
        ?.map((chunk: any) => ({
          uri: chunk.web?.uri || '',
          title: chunk.web?.title || '',
        }))
        .filter((source: Source) => source.uri) ?? [];
      
      const uniqueSources = Array.from(new Map(sources.map(item => [item['uri'], item])).values());


      const modelMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: modelText,
        sources: uniqueSources,
      };

      setMessages((prev) => [...prev, modelMessage]);
    } catch (e: any) {
      console.error(e);
      const errorMessage = "Sorry, I encountered an error. Please try again. Details: " + e.message;
      setError(errorMessage);
       const modelMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: errorMessage
      };
      setMessages((prev) => [...prev, modelMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading, chat]);

  const handlePromptClick = (prompt: string) => {
    setInput(prompt);
    inputRef.current?.focus();
  };
  
  const handleLearnMore = (query: string) => {
    setInput(query);
    setIsChecklistOpen(false);
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage();
  };
  
  const handleFilterChange = (name: keyof typeof filters, value: string) => {
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleClearFilters = () => {
    setFilters({
      keyword: '',
      role: 'all',
      startDate: '',
      endDate: '',
    });
  };

  const filteredMessages = useMemo(() => {
    const { keyword, role, startDate, endDate } = filters;
    const isFiltering = keyword || role !== 'all' || startDate || endDate;

    if (!isFiltering) {
      return messages;
    }

    return messages.filter(msg => {
      const messageTimestamp = parseInt(msg.id, 10);
      if (isNaN(messageTimestamp)) return false;
      const messageDate = new Date(messageTimestamp);

      const keywordMatch = !keyword || msg.text.toLowerCase().includes(keyword.toLowerCase());
      const roleMatch = role === 'all' || msg.role === role;
      
      const startDateMatch = !startDate || messageDate.setHours(0,0,0,0) >= new Date(startDate).setHours(0,0,0,0);
      
      const endDateObj = endDate ? new Date(endDate) : null;
      if (endDateObj) {
        endDateObj.setHours(23, 59, 59, 999);
      }
      const endDateMatch = !endDateObj || messageDate <= endDateObj;

      return keywordMatch && roleMatch && startDateMatch && endDateMatch;
    });
  }, [messages, filters]);

  const isAnyFilterActive = filters.keyword || filters.role !== 'all' || filters.startDate || filters.endDate;


  return (
    <div className="flex flex-col h-screen bg-slate-900 text-white">
      <Header onToggleFilters={() => setIsFilterVisible(prev => !prev)} isFilterVisible={isFilterVisible} />
      {isFilterVisible && (
        <FilterPanel 
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters}
        />
      )}
      <main className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {filteredMessages.length > 0 ? (
            filteredMessages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} />
            ))
          ) : (
             <div className="text-center text-slate-400 p-8 bg-slate-800/50 rounded-lg">
                <h3 className="text-lg font-semibold text-white">No Messages Found</h3>
                <p className="mt-2 text-sm">Try adjusting your filters or clear them to see the full conversation.</p>
             </div>
          )}

          {isLoading && <ChatMessage isLoading />}
          {error && <div className="text-red-400 bg-red-900/50 p-3 rounded-lg text-center">{error}</div>}
          <div ref={messagesEndRef} />
        </div>
      </main>
      <div className="sticky bottom-0 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto p-4 md:p-6">
          {messages.length <= 1 && !isAnyFilterActive && (
            <div className="mb-4 animate-fade-in text-center">
              <ExamplePrompts onPromptClick={handlePromptClick} isLoading={isLoading} />
              <div className="flex items-center justify-center my-3">
                <span className="h-px w-1/4 bg-slate-700"></span>
                <span className="px-2 text-xs text-slate-500 uppercase">or</span>
                <span className="h-px w-1/4 bg-slate-700"></span>
              </div>
              <button
                onClick={() => setIsChecklistOpen(true)}
                disabled={isLoading}
                className="inline-flex items-center bg-slate-800 border border-slate-700 rounded-full px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12l2 2 4-4"/><path d="M5 12h14"/><path d="M5 12a7 7 0 1 1 14 0 7 7 0 0 1-14 0z"/></svg>
                Open Tax Filing Checklist
              </button>
            </div>
          )}
          <form onSubmit={handleFormSubmit}>
            <ChatInput
              ref={inputRef}
              input={input}
              setInput={setInput}
              isLoading={isLoading}
            />
          </form>
        </div>
      </div>
      {isChecklistOpen && <ChecklistModal onClose={() => setIsChecklistOpen(false)} onLearnMore={handleLearnMore} />}
    </div>
  );
};

export default App;
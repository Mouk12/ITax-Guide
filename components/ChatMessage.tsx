
import React from 'react';
import { Message, Source } from '../types';
import { LoadingIcon } from './LoadingIcon';

interface ChatMessageProps {
  message?: Message;
  isLoading?: boolean;
}

const formatContent = (text: string) => {
  const html = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br />');
  return { __html: html };
};

const SourcePill: React.FC<{ source: Source }> = ({ source }) => (
  <a
    href={source.uri}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center bg-slate-600 hover:bg-slate-500 text-slate-200 text-xs font-medium px-2.5 py-1 rounded-full transition-colors truncate"
  >
    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.72"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.72-1.72"></path></svg>
    <span className="truncate">{source.title || new URL(source.uri).hostname}</span>
  </a>
);

const ChatMessage: React.FC<ChatMessageProps> = ({ message, isLoading }) => {
  if (isLoading) {
    return (
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 h-8 w-8 rounded-full bg-slate-700 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"/><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 2v2"/><path d="M9 2v2"/></svg>
        </div>
        <div className="bg-slate-700/50 rounded-lg p-4 flex items-center space-x-2">
           <LoadingIcon />
           <span className="text-slate-400">Thinking...</span>
        </div>
      </div>
    );
  }

  if (!message) return null;

  const isModel = message.role === 'model';

  return (
    <div className={`flex items-start space-x-4 ${!isModel ? 'justify-end' : ''}`}>
      {isModel && (
        <div className="flex-shrink-0 h-8 w-8 rounded-full bg-slate-700 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"/><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 2v2"/><path d="M9 2v2"/></svg>
        </div>
      )}
      <div className={`max-w-2xl w-full ${isModel ? 'order-2' : 'order-1'}`}>
        <div
          className={`rounded-lg p-4 ${
            isModel ? 'bg-slate-700/50' : 'bg-blue-600'
          }`}
        >
          <div className="prose prose-invert prose-sm max-w-none" dangerouslySetInnerHTML={formatContent(message.text)}></div>
        </div>
        {isModel && message.sources && message.sources.length > 0 && (
          <div className="mt-3">
            <h4 className="text-xs text-slate-400 mb-2 font-semibold">Sources:</h4>
            <div className="flex flex-wrap gap-2">
              {message.sources.map((source) => (
                <SourcePill key={source.uri} source={source} />
              ))}
            </div>
          </div>
        )}
      </div>
      {!isModel && (
         <div className="flex-shrink-0 h-8 w-8 rounded-full bg-slate-600 flex items-center justify-center order-2">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        </div>
      )}
    </div>
  );
};

export default ChatMessage;

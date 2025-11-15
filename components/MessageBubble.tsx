
import React from 'react';
import type { Message } from '../types';
import { marked } from 'marked';

interface MessageBubbleProps {
  message: Message;
}

const UserIcon = () => (
    <div className="w-8 h-8 rounded-full bg-slate-600 flex-shrink-0 flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-300" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
        </svg>
    </div>
);

const ModelIcon = () => (
     <div className="w-8 h-8 rounded-full bg-sky-500 flex-shrink-0 flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
    </div>
);

const ErrorIcon = () => (
    <div className="w-8 h-8 rounded-full bg-red-500 flex-shrink-0 flex items-center justify-center">
         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    </div>
);

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === 'user';
  const isError = message.role === 'error';
  
  const containerClasses = `flex items-start gap-3 max-w-4xl mx-auto ${isUser ? 'flex-row-reverse' : ''}`;
  const bubbleClasses = `p-4 rounded-xl max-w-2xl ${
    isUser
      ? 'bg-sky-500 text-white rounded-br-none'
      : isError 
      ? 'bg-red-500/20 text-red-300 border border-red-500/50 rounded-bl-none'
      : 'bg-slate-700 text-slate-200 rounded-bl-none'
  }`;
  
  const parsedText = message.role === 'model' ? marked.parse(message.text) : message.text;
  
  return (
    <div className={containerClasses}>
      {isUser ? <UserIcon /> : isError ? <ErrorIcon /> : <ModelIcon />}
      <div className={bubbleClasses}>
        {message.image && (
          <img
            src={message.image}
            alt="User upload"
            className="rounded-lg mb-3 max-w-xs"
          />
        )}
         {message.role === 'model' ? (
          <div className="prose prose-invert prose-sm" dangerouslySetInnerHTML={{ __html: parsedText as string }} />
        ) : (
          <p className="whitespace-pre-wrap">{message.text}</p>
        )}
      </div>
    </div>
  );
};


import React, { useState, useRef, useEffect } from 'react';
import { Header } from './components/Header';
import { FeatureTabs } from './components/FeatureTabs';
import { MessageBubble } from './components/MessageBubble';
import { ChatInput } from './components/ChatInput';
import { ItineraryForm } from './components/ItineraryForm';
import { Spinner } from './components/Spinner';
import { generateResponse } from './services/geminiService';
import type { Message } from './types';
import { FeatureMode } from './types';

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [featureMode, setFeatureMode] = useState<FeatureMode>(FeatureMode.QA);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (text: string, image?: { data: string; mimeType: string; displayUrl: string }) => {
    if (!text && !image) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      text,
      image: image?.displayUrl,
    };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const responseText = await generateResponse(text, image, featureMode);
      const modelMessage: Message = {
        id: `model-${Date.now()}`,
        role: 'model',
        text: responseText,
      };
      setMessages(prev => [...prev, modelMessage]);
    } catch (error) {
      console.error("Error from Gemini API:", error);
      const errorMessage: Message = {
        id: `error-${Date.now()}`,
        role: 'error',
        text: "Sorry, I couldn't get a response. Please check your API key and try again.",
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-900 text-slate-100 font-sans">
      <Header />
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        {messages.length === 0 && !isLoading && (
          <div className="flex flex-col items-center justify-center h-full text-slate-500">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
            <h1 className="text-2xl font-semibold">AI Travel Assistant</h1>
            <p className="mt-2">Your multimodal travel companion.</p>
          </div>
        )}
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        {isLoading && (
          <div className="flex justify-center py-4">
            <Spinner />
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <div className="p-4 bg-slate-900/80 backdrop-blur-sm border-t border-slate-700">
        <div className="max-w-4xl mx-auto">
          <FeatureTabs currentMode={featureMode} setMode={setFeatureMode} />
          {featureMode === FeatureMode.ITINERARY ? (
            <ItineraryForm onSend={handleSend} isLoading={isLoading} />
          ) : (
            <ChatInput onSend={handleSend} isLoading={isLoading} mode={featureMode} />
          )}
        </div>
      </div>
    </div>
  );
}
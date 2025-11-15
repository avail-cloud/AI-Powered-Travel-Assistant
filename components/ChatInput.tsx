
import React, { useState, useRef, useCallback } from 'react';
import { FeatureMode, FeatureInfo } from '../types';

interface ChatInputProps {
  onSend: (text: string, image?: { data: string; mimeType: string; displayUrl: string }) => void;
  isLoading: boolean;
  mode: FeatureMode;
}

const fileToData = (file: File): Promise<{ data: string; mimeType: string; displayUrl: string }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        // data:image/jpeg;base64,.....
        const displayUrl = result;
        const base64Data = result.split(',')[1];
        resolve({ data: base64Data, mimeType: file.type, displayUrl });
      } else {
        reject(new Error("Failed to read file."));
      }
    };
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
};


export const ChatInput: React.FC<ChatInputProps> = ({ onSend, isLoading, mode }) => {
  const [text, setText] = useState('');
  const [imageFile, setImageFile] = useState<{file: File, displayUrl: string} | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const featureConfig = FeatureInfo[mode];

  const handleSend = useCallback(async () => {
    if (isLoading) return;
    
    let imageData: { data: string; mimeType: string; displayUrl: string } | undefined = undefined;
    if (imageFile) {
        imageData = await fileToData(imageFile.file);
    }

    if (!text && !imageData) return;

    onSend(text, imageData);
    setText('');
    setImageFile(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  }, [text, imageFile, isLoading, onSend]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImageFile({file, displayUrl: URL.createObjectURL(file)});
    }
  };

  const isSendDisabled = isLoading || (featureConfig.requiresText && !text) || (featureConfig.requiresImage && !imageFile);

  return (
    <div className="bg-slate-800 rounded-xl p-2 flex flex-col gap-2 transition-all duration-300">
        {imageFile && (
             <div className="relative group w-32 h-32 rounded-lg overflow-hidden">
                <img src={imageFile.displayUrl} alt="Preview" className="w-full h-full object-cover"/>
                <button
                    onClick={() => {
                        setImageFile(null)
                        if (fileInputRef.current) fileInputRef.current.value = '';
                    }}
                    className="absolute top-1 right-1 bg-black/50 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
        )}
        <div className="flex items-center gap-2">
            <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                }
                }}
                placeholder={featureConfig.placeholder}
                className="flex-1 bg-transparent p-2 text-slate-200 placeholder-slate-500 focus:outline-none resize-none"
                rows={1}
                disabled={isLoading}
            />
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
            />
            <button
                onClick={() => fileInputRef.current?.click()}
                disabled={isLoading}
                className="p-2 rounded-full text-slate-400 hover:bg-slate-700 hover:text-sky-400 transition-colors"
                aria-label="Upload Image"
            >
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
            </button>
            <button
                onClick={handleSend}
                disabled={isSendDisabled}
                className="bg-sky-500 text-white rounded-lg px-4 py-2 font-semibold transition-colors duration-200 enabled:hover:bg-sky-600 disabled:bg-slate-600 disabled:cursor-not-allowed"
            >
                Send
            </button>
        </div>
    </div>
  );
};

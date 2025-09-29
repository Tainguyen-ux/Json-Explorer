
import React from 'react';
import { FileIcon, PasteIcon } from './Icons';

interface WelcomeScreenProps {
  onOpenFile: () => void;
  onPaste: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onOpenFile, onPaste }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-slate-500 dark:text-dark-text-secondary">
      <div className="text-center">
        <h1 className="text-2xl font-semibold mb-4 text-slate-700 dark:text-dark-text">JSON Explorer</h1>
        <p className="mb-6">A modern tool to view and compare JSON files.</p>
        <button
          onClick={onOpenFile}
          className="flex items-center justify-center px-4 py-2 bg-brand text-white rounded-md hover:bg-sky-500 transition-colors"
        >
          <FileIcon />
          <span className="ml-2">Open a File</span>
        </button>
        <p className="mt-4 text-sm text-slate-400 dark:text-slate-500">or</p>
         <button
          onClick={onPaste}
          className="flex items-center justify-center mt-2 px-4 py-2 bg-slate-200 dark:bg-dark-bg-secondary text-slate-700 dark:text-dark-text rounded-md hover:bg-slate-300 dark:hover:bg-dark-bg-tertiary transition-colors"
        >
          <PasteIcon />
          <span className="ml-2">Paste from Clipboard</span>
        </button>
        <p className="mt-4 text-sm">or drag and drop a file anywhere</p>
        <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">Keyboard Shortcuts: Ctrl+O, Ctrl+V</p>
      </div>
    </div>
  );
};

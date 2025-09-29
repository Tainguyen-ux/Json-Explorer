import React from 'react';
import type { Theme } from '../types';
import { FormatIcon, SunIcon, MoonIcon, CopyIcon } from './Icons';

interface ToolbarProps {
  onPrettify: () => void;
  onMinify: () => void;
  onSaveAs: () => void;
  onCopy: () => void;
  theme: Theme;
  toggleTheme: () => void;
  canFormat: boolean;
}

const TooltipButton = ({ children, tooltip, onClick, disabled = false }: { children: React.ReactNode, tooltip: string, onClick?: () => void, disabled?: boolean }) => (
  <div className="relative group">
    <button
      onClick={onClick}
      disabled={disabled}
      className="p-2 rounded-md hover:bg-slate-200 dark:hover:bg-dark-bg-secondary disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent dark:disabled:hover:bg-transparent"
    >
      {children}
    </button>
    <div className="absolute z-10 hidden group-hover:block bg-slate-800 text-white text-xs rounded py-1 px-2 mt-1 whitespace-nowrap -translate-x-1/2 left-1/2">
      {tooltip}
    </div>
  </div>
);

export const Toolbar: React.FC<ToolbarProps> = ({
  onPrettify,
  onMinify,
  onSaveAs,
  onCopy,
  theme,
  toggleTheme,
  canFormat,
}) => {
  return (
    <div className="flex items-center p-2 border-b border-slate-200 dark:border-dark-bg-secondary bg-white dark:bg-dark-bg">
      <div className="flex items-center space-x-1">
        <TooltipButton tooltip="Save As (Ctrl+S)" onClick={onSaveAs} disabled={!canFormat}>
           <svg className="w-5 h-5" strokeWidth="1.5" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M6 4h10l4 4v10a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2" /><path d="M12 14m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M14 4l0 4l-6 0l0 -4" /></svg>
        </TooltipButton>
      </div>
      <div className="h-6 w-px bg-slate-200 dark:bg-dark-bg-secondary mx-2"></div>
      <div className="flex items-center space-x-1">
        <TooltipButton tooltip="Pretty Print" onClick={onPrettify} disabled={!canFormat}>
          <FormatIcon />
        </TooltipButton>
         <TooltipButton tooltip="Minify" onClick={onMinify} disabled={!canFormat}>
          <svg className="w-5 h-5" strokeWidth="1.5" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 12h16" /></svg>
        </TooltipButton>
        <TooltipButton tooltip="Copy Formatted" onClick={onCopy} disabled={!canFormat}>
          <CopyIcon />
        </TooltipButton>
      </div>
      <div className="flex-grow"></div>
      <div className="flex items-center">
        <TooltipButton tooltip="Toggle Theme (Ctrl+T)" onClick={toggleTheme}>
          {theme === 'light' ? <MoonIcon /> : <SunIcon />}
        </TooltipButton>
      </div>
    </div>
  );
};

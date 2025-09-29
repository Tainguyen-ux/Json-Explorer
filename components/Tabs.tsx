
import React from 'react';
import type { OpenFile } from '../types';
import { CloseIcon } from './Icons';

interface TabsProps {
  files: OpenFile[];
  activeFileId: string | null;
  onTabClick: (id: string) => void;
  onTabClose: (id: string) => void;
  onPlusClick: () => void;
}

export const Tabs: React.FC<TabsProps> = ({ files, activeFileId, onTabClick, onTabClose, onPlusClick }) => {
  return (
    <div className="flex border-b border-slate-200 dark:border-dark-bg-secondary bg-slate-50 dark:bg-dark-bg-secondary/30">
      <div className="flex items-center overflow-x-auto">
        {files.map(file => (
          <div
            key={file.id}
            onClick={() => onTabClick(file.id)}
            className={`flex items-center justify-between pl-3 pr-2 py-2 text-sm cursor-pointer border-r border-slate-200 dark:border-dark-bg-secondary whitespace-nowrap ${
              activeFileId === file.id
                ? 'bg-white dark:bg-dark-bg text-brand'
                : 'text-slate-600 dark:text-dark-text-secondary hover:bg-slate-100 dark:hover:bg-dark-bg-secondary'
            }`}
          >
            <span>{file.name}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onTabClose(file.id);
              }}
              className="ml-2 p-0.5 rounded hover:bg-slate-300 dark:hover:bg-dark-bg-tertiary"
            >
              <CloseIcon className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
      <button 
        onClick={onPlusClick}
        className="px-3 py-2 text-slate-500 hover:bg-slate-200 dark:hover:bg-dark-bg-secondary"
        title="Open new file"
      >
        +
      </button>
    </div>
  );
};

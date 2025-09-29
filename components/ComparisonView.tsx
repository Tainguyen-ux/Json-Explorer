
import React, { useState } from 'react';
import type { OpenFile, DiffResult } from '../types';
import { JsonViewer } from './JsonViewer';

interface ComparisonViewProps {
  fileA: OpenFile;
  fileB: OpenFile;
  diffs: { left: DiffResult; right: DiffResult };
}

export const ComparisonView: React.FC<ComparisonViewProps> = ({ fileA, fileB, diffs }) => {
  const [isSynced, setIsSynced] = useState(true); // Placeholder for future scroll sync
  
  return (
    <div className="flex flex-col h-full">
      <div className="p-2 border-b border-slate-200 dark:border-dark-bg-secondary text-sm">
        Comparing <span className="font-semibold text-brand">{fileA.name}</span> and <span className="font-semibold text-brand">{fileB.name}</span>
      </div>
      <div className="grid grid-cols-2 flex-grow overflow-hidden">
        <div className="h-full overflow-auto border-r border-slate-200 dark:border-dark-bg-secondary">
          <JsonViewer 
            fileContent={fileA.parsedContent} 
            rawContent={fileA.content}
            diffs={diffs.left}
          />
        </div>
        <div className="h-full overflow-auto">
          <JsonViewer 
            fileContent={fileB.parsedContent} 
            rawContent={fileB.content}
            diffs={diffs.right}
          />
        </div>
      </div>
    </div>
  );
};

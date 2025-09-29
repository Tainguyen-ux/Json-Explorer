import React from 'react';

interface StatusBarProps {
  isValid: boolean | null; // null when input is empty
  rawSize: number;
}

export const StatusBar: React.FC<StatusBarProps> = ({ isValid, rawSize }) => {
  const statusText = isValid === null ? 'Ready' : isValid ? 'Valid JSON' : 'Invalid JSON';
  const statusColor = isValid === null ? '' : isValid ? 'text-green-500' : 'text-red-500';

  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="flex items-center justify-between px-4 py-1 border-t border-slate-200 dark:border-dark-bg-secondary bg-slate-50 dark:bg-dark-bg text-sm text-slate-600 dark:text-dark-text-secondary">
      <div className="flex items-center space-x-4">
        <span className={`font-semibold ${statusColor}`}>{statusText}</span>
        {rawSize > 0 && <span>{formatBytes(rawSize)}</span>}
      </div>
      <div>
        <span>UTF-8</span>
        <span className="mx-2">|</span>
        <span>JSON</span>
      </div>
    </div>
  );
};

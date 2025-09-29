import React, { useState, useEffect, useCallback, useMemo } from 'react';
import type { Theme } from './types';
import { Toolbar } from './components/Toolbar';
import { JsonViewer } from './components/JsonViewer';
import { StatusBar } from './components/StatusBar';

const useKeyboardShortcuts = (map: { [key: string]: (e: KeyboardEvent) => void }) => {
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            const key = event.key.toLowerCase();
            const shortcut = `${event.ctrlKey ? 'ctrl+' : ''}${event.metaKey ? 'meta+' : ''}${key}`;
            if (map[shortcut]) {
                event.preventDefault();
                map[shortcut](event);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [map]);
};

export default function App() {
  const [theme, setTheme] = useState<Theme>('dark');
  const [rawJson, setRawJson] = useState<string>('');
  
  const parsedResult = useMemo(() => {
    if (!rawJson.trim()) {
        return { data: null, error: null };
    }
    try {
        const data = JSON.parse(rawJson);
        return { data, error: null };
    } catch (e) {
        const message = e instanceof Error ? e.message : String(e);
        return { data: null, error: message };
    }
  }, [rawJson]);
  
  const isValidJson = parsedResult.data !== null && parsedResult.error === null;
  
  const formattedJson = useMemo(() => {
    if (isValidJson) {
      return JSON.stringify(parsedResult.data, null, 2);
    }
    return '';
  }, [isValidJson, parsedResult.data]);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove(theme === 'dark' ? 'light' : 'dark');
    root.classList.add(theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const handlePrettify = () => {
      if (isValidJson) {
          setRawJson(formattedJson);
      } else {
          alert("Cannot prettify invalid JSON.");
      }
  };

  const handleMinify = () => {
      if (isValidJson) {
          setRawJson(JSON.stringify(parsedResult.data));
      } else {
          alert("Cannot minify invalid JSON.");
      }
  };

  const handleCopy = () => {
      if (isValidJson) {
          navigator.clipboard.writeText(formattedJson).catch(err => {
              alert('Failed to copy text to clipboard.');
          });
      } else {
          alert('There is no valid formatted JSON to copy.');
      }
  };

  const handleSaveAs = () => {
      if (!isValidJson) { 
          alert("Nothing to save. The JSON is not valid."); 
          return; 
      }

      const blob = new Blob([formattedJson], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'data.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
  };
  
  useKeyboardShortcuts({
      'ctrl+s': handleSaveAs,
      'meta+s': handleSaveAs,
      'ctrl+t': toggleTheme,
      'meta+t': toggleTheme,
  });
  
  return (
    <div className="flex flex-col h-screen font-sans bg-slate-100 dark:bg-dark-bg-secondary">
      <Toolbar 
        onPrettify={handlePrettify}
        onMinify={handleMinify}
        onSaveAs={handleSaveAs}
        onCopy={handleCopy}
        theme={theme}
        toggleTheme={toggleTheme}
        canFormat={isValidJson}
      />
      <main className="grid md:grid-cols-2 flex-grow overflow-hidden gap-2 p-2">
        {/* Left Pane */}
        <div className="flex flex-col h-full rounded-md overflow-hidden bg-white dark:bg-dark-bg shadow">
          <div className="p-2 border-b border-slate-200 dark:border-dark-bg-secondary text-sm font-semibold text-slate-600 dark:text-dark-text-secondary">
            Raw JSON Input
          </div>
          <div className="relative flex-grow">
            <textarea
              className="w-full h-full p-4 font-mono text-sm bg-white dark:bg-dark-bg border-none focus:outline-none resize-none"
              value={rawJson}
              onChange={(e) => setRawJson(e.target.value)}
              placeholder='Paste your JSON here...'
              spellCheck="false"
              aria-label="Raw JSON Input"
            />
          </div>
          {parsedResult.error && (
            <div className="flex-shrink-0 p-3 border-t border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-xs font-mono" role="alert">
              <p className="font-bold mb-1">Syntax Error:</p>
              <pre className="whitespace-pre-wrap">{parsedResult.error}</pre>
            </div>
          )}
        </div>
        
        {/* Right Pane */}
        <div className="flex flex-col h-full rounded-md overflow-hidden bg-white dark:bg-dark-bg shadow">
           <div className="p-2 border-b border-slate-200 dark:border-dark-bg-secondary text-sm font-semibold text-slate-600 dark:text-dark-text-secondary">
            Formatted Output
          </div>
          <div className="flex-grow overflow-auto">
            {isValidJson ? (
              <JsonViewer fileContent={parsedResult.data} rawContent={formattedJson} />
            ) : (
              <div className="flex items-center justify-center h-full text-slate-400 dark:text-slate-500 p-4 text-center">
                <p>
                  {rawJson.trim() 
                   ? 'Fix the syntax error to see the formatted output.' 
                   : 'Formatted tree and raw views will appear here.'
                  }
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
      <StatusBar 
        isValid={rawJson.trim() ? isValidJson : null} 
        rawSize={rawJson.length} 
      />
    </div>
  );
}

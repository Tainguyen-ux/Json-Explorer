

import React, { useState, useEffect, useMemo } from 'react';
// FIX: Import DiffResult type.
import type { ViewMode, DiffResult } from '../types';
import { ChevronDownIcon, ChevronRightIcon, SearchIcon } from './Icons';

// --- Helper Functions and Components ---

const getValueClass = (value: any): string => {
  const type = typeof value;
  if (value === null) return 'text-red-500 dark:text-red-400';
  if (type === 'string') return 'text-green-600 dark:text-green-400';
  if (type === 'number') return 'text-blue-600 dark:text-blue-400';
  if (type === 'boolean') return 'text-purple-600 dark:text-purple-400';
  return '';
};

const highlightMatches = (text: string, searchTerm: string) => {
  if (!searchTerm) return text;
  const parts = text.split(new RegExp(`(${searchTerm})`, 'gi'));
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === searchTerm.toLowerCase() ? (
          <mark key={i} className="bg-yellow-300 dark:bg-yellow-500 text-black rounded px-0.5">
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </>
  );
};

// --- JsonNode Component ---

interface JsonNodeProps {
  nodeKey: string;
  value: any;
  level: number;
  path: string;
  expandedPaths: Set<string>;
  toggleExpand: (path: string) => void;
  searchTerm: string;
  searchMatches: Set<string>;
}

const JsonNode: React.FC<JsonNodeProps> = React.memo(({ nodeKey, value, level, path, expandedPaths, toggleExpand, searchTerm, searchMatches }) => {
  const isObject = value !== null && typeof value === 'object';
  const isExpanded = expandedPaths.has(path);
  
  const hasSearchMatch = searchMatches.has(path);
  const hasChildMatch = useMemo(() => {
    if (!searchTerm || !isObject) return false;
    for (const p of searchMatches) {
      if (p.startsWith(path + '.')) return true;
    }
    return false;
  }, [searchTerm, isObject, searchMatches, path]);
  
  const isDimmed = searchTerm && !hasSearchMatch && !hasChildMatch;
  const indent = level * 1.5;

  const handleToggle = () => isObject && toggleExpand(path);

  const keyElement = (
      <span className="text-slate-800 dark:text-slate-300 font-semibold cursor-pointer select-none" onClick={handleToggle}>
        {highlightMatches(nodeKey, searchTerm)}
      </span>
  );

  if (isObject) {
    const entries = Object.entries(value);
    const summary = Array.isArray(value) ? `[${entries.length}]` : `{${entries.length}}`;
    
    return (
      <div style={{ paddingLeft: `${indent}rem` }} className={`text-sm ${isDimmed ? 'opacity-40' : ''}`}>
        <div className="flex items-center">
           <div onClick={handleToggle} className="cursor-pointer mr-1">
            {isExpanded ? <ChevronDownIcon className="w-3.5 h-3.5" /> : <ChevronRightIcon className="w-3.5 h-3.5" />}
          </div>
          {keyElement}: <span className="text-slate-500 ml-1">{summary}</span>
        </div>
        {isExpanded && (
          <div>
            {entries.map(([key, childValue]) => (
              <JsonNode
                key={key}
                nodeKey={key}
                value={childValue}
                level={level + 1}
                path={`${path}.${key}`}
                expandedPaths={expandedPaths}
                toggleExpand={toggleExpand}
                searchTerm={searchTerm}
                searchMatches={searchMatches}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={{ paddingLeft: `${indent + 1.25}rem` }} className={`text-sm flex items-start ${isDimmed ? 'opacity-40' : ''}`}>
      <span className="text-slate-800 dark:text-slate-300 font-semibold select-none">{highlightMatches(`"${nodeKey}"`, searchTerm)}: </span>
      <span className={`ml-1 ${getValueClass(value)}`}>
        {typeof value === 'string' ? `"${highlightMatches(value, searchTerm)}"` : highlightMatches(String(value), searchTerm)}
      </span>
    </div>
  );
});

// --- JsonTreeView Component ---

interface JsonTreeViewProps {
  data: any;
  searchTerm: string;
}

const JsonTreeView: React.FC<JsonTreeViewProps> = ({ data, searchTerm }) => {
  const [expandedPaths, setExpandedPaths] = useState<Set<string>>(new Set(['root']));

  const searchMatches = useMemo(() => {
    const matches = new Set<string>();
    if (!searchTerm) return matches;

    const traverse = (obj: any, path: string) => {
      for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
          const newPath = path ? `${path}.${key}` : key;
          const value = obj[key];
          if (key.toLowerCase().includes(searchTerm.toLowerCase())) {
            matches.add(newPath);
          }
          if (typeof value === 'string' && value.toLowerCase().includes(searchTerm.toLowerCase())) {
            matches.add(newPath);
          } else if (typeof value === 'number' && String(value).toLowerCase().includes(searchTerm.toLowerCase())) {
            matches.add(newPath);
          }
          if (typeof value === 'object' && value !== null) {
            traverse(value, newPath);
          }
        }
      }
    };
    traverse(data, 'root');
    return matches;
  }, [data, searchTerm]);
  
  useEffect(() => {
    if (searchTerm) {
      const newExpanded = new Set<string>(['root']);
      searchMatches.forEach(path => {
        const parts = path.split('.');
        let currentPath = '';
        for(let i=0; i<parts.length -1; i++){
           currentPath = currentPath ? `${currentPath}.${parts[i]}` : parts[i];
           newExpanded.add(currentPath);
        }
      });
      setExpandedPaths(newExpanded);
    } else {
        setExpandedPaths(new Set(['root']))
    }
  }, [searchTerm, searchMatches]);
  

  const toggleExpand = (path: string) => {
    setExpandedPaths(prev => {
      const newSet = new Set(prev);
      if (newSet.has(path)) {
        newSet.delete(path);
      } else {
        newSet.add(path);
      }
      return newSet;
    });
  };

  return <JsonNode nodeKey="root" value={data} level={0} path="root" expandedPaths={expandedPaths} toggleExpand={toggleExpand} searchTerm={searchTerm} searchMatches={searchMatches} />;
};

// --- RawJsonView Component ---
const RawJsonView: React.FC<{ content: string }> = ({ content }) => {
    const highlightedJson = useMemo(() => {
        const json = content
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        return json.replace(
            /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
            (match) => {
                let cls = 'text-blue-600 dark:text-blue-400'; // number
                if (/^"/.test(match)) {
                    if (/:$/.test(match)) {
                        cls = 'text-slate-800 dark:text-slate-300 font-semibold'; // key
                    } else {
                        cls = 'text-green-600 dark:text-green-400'; // string
                    }
                } else if (/true|false/.test(match)) {
                    cls = 'text-purple-600 dark:text-purple-400'; // boolean
                } else if (/null/.test(match)) {
                    cls = 'text-red-500 dark:text-red-400'; // null
                }
                return `<span class="${cls}">${match}</span>`;
            }
        );
    }, [content]);

    return (
        <pre className="text-sm p-4 whitespace-pre-wrap break-all">
            <code dangerouslySetInnerHTML={{ __html: highlightedJson }} />
        </pre>
    );
};


// --- Main JsonViewer Component ---

interface JsonViewerProps {
  fileContent: any;
  rawContent: string;
  // FIX: Add optional diffs prop to support ComparisonView.
  diffs?: DiffResult;
}

export const JsonViewer: React.FC<JsonViewerProps> = ({ fileContent, rawContent }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('tree');
  const [searchTerm, setSearchTerm] = useState('');

  // Reset search term when content changes to avoid stale search results
  useEffect(() => {
    setSearchTerm('');
  }, [fileContent]);

  return (
    <div className="flex flex-col h-full bg-white dark:bg-dark-bg">
      <div className="flex items-center justify-between p-2 border-b border-slate-200 dark:border-dark-bg-secondary">
        <div className="flex items-center bg-slate-100 dark:bg-dark-bg-secondary rounded-md">
           <button onClick={() => setViewMode('tree')} className={`px-3 py-1 text-sm rounded-md ${viewMode === 'tree' ? 'bg-white dark:bg-dark-bg-tertiary shadow' : 'hover:bg-slate-200 dark:hover:bg-dark-bg-tertiary/50'}`}>Tree</button>
           <button onClick={() => setViewMode('raw')} className={`px-3 py-1 text-sm rounded-md ${viewMode === 'raw' ? 'bg-white dark:bg-dark-bg-tertiary shadow' : 'hover:bg-slate-200 dark:hover:bg-dark-bg-tertiary/50'}`}>Raw</button>
        </div>
        {viewMode === 'tree' && (
          <div className="relative">
            <input
              type="text"
              placeholder="Search keys/values..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-64 pl-8 pr-2 py-1 text-sm bg-slate-100 dark:bg-dark-bg-secondary border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-brand"
            />
            <div className="absolute inset-y-0 left-0 flex items-center pl-2">
              <SearchIcon />
            </div>
          </div>
        )}
      </div>
      <div className="flex-grow overflow-auto p-2">
        {viewMode === 'tree' ? (
          <JsonTreeView data={fileContent} searchTerm={searchTerm} />
        ) : (
          <RawJsonView content={rawContent} />
        )}
      </div>
    </div>
  );
};
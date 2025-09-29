
export type Theme = 'light' | 'dark';

export type ViewMode = 'tree' | 'raw';

// FIX: Add OpenFile interface for use in Tabs and Comparison components.
export interface OpenFile {
  id: string;
  name: string;
  content: string;
  parsedContent: any;
}

// FIX: Add DiffResult type for use in Comparison component.
export type DiffResult = any;


// Type declarations for jsondiffpatch loaded from CDN
declare global {
  const jsondiffpatch: {
    create(options?: any): JsonDiffPatcher;
  };

  interface JsonDiffPatcher {
    diff(left: any, right: any): any;
  }
}
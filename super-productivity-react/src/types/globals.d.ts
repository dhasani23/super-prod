// Global type definitions for Super Productivity React app

declare global {
  interface Window {
    ea?: {
      isSnap?: () => boolean;
      exportData?: (filename: string, data: string) => Promise<{ path?: string; wasCanceled?: boolean }>;
      [key: string]: any;
    };
  }
  
  interface Console {
    exportLogHistory?: () => void;
  }
}

export {};

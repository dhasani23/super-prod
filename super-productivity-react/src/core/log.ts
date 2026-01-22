// Stub log module for React version
// This will be replaced with proper logging implementation

export const Log = {
  log: (...args: any[]) => {
    if (process.env.NODE_ENV !== 'production') {
      console.log(...args);
    }
  },
  error: (...args: any[]) => {
    if (process.env.NODE_ENV !== 'production') {
      console.error(...args);
    }
  },
  err: (...args: any[]) => {
    if (process.env.NODE_ENV !== 'production') {
      console.error(...args);
    }
  },
  warn: (...args: any[]) => {
    if (process.env.NODE_ENV !== 'production') {
      console.warn(...args);
    }
  },
  info: (...args: any[]) => {
    if (process.env.NODE_ENV !== 'production') {
      console.info(...args);
    }
  },
  exportLogHistory: (): string => {
    // Stub implementation - returns empty JSON array
    return '[]';
  },
};

export const devError = (message: string, ...args: any[]) => {
  if (process.env.NODE_ENV !== 'production') {
    console.error(message, ...args);
  }
};

export const devLog = (message: string, ...args: any[]) => {
  if (process.env.NODE_ENV !== 'production') {
    console.log(message, ...args);
  }
};

export const devWarn = (message: string, ...args: any[]) => {
  if (process.env.NODE_ENV !== 'production') {
    console.warn(message, ...args);
  }
};

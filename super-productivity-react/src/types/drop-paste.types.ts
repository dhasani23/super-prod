// Stub drop-paste types for React version
export type DropPasteInputType = 'IMG' | 'FILE' | 'LINK' | 'TEXT';

export interface DropPasteInput {
  path?: string;
  type?: DropPasteInputType;
  [key: string]: any;
}

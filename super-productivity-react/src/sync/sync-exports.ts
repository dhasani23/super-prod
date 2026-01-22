// Stub sync exports for React version
export class WebCryptoNotAvailableError extends Error {
  constructor() {
    super('WebCrypto not available');
  }
}

export function createSha1Hash(data: any): string {
  // Stub implementation - would use crypto in real version
  return 'stub-hash-' + JSON.stringify(data).length;
}


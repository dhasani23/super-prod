// Stub string-to-ms converter for React version
export function stringToMs(str: string): number {
  // Basic implementation - can be enhanced later
  const match = str.match(/(\d+)([smhd])/);
  if (!match) return 0;
  
  const [, value, unit] = match;
  const multipliers = { s: 1000, m: 60000, h: 3600000, d: 86400000 };
  return parseInt(value) * (multipliers[unit as keyof typeof multipliers] || 0);
}

export function generateAccountNumber(): string {
  const base = Math.floor(100000 + Math.random() * 900000);
  return String(base);
}

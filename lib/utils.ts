export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

export function isPlaceholderValue(value: string | undefined | null): boolean {
  if (!value) return true;
  return value.includes('[Editable Placeholder') || value.startsWith('PLACEHOLDER');
}

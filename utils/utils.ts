export const buildQueryString = (obj: Record<string, any>) =>
  Object.entries(obj)
    .filter(([, v]) => v !== undefined && v !== null && `${v}`.trim())
    .map(([k, v]) => `${k}=${encodeURIComponent(v)}`)
    .join("&");

export const truncateText = (text: string, maxLength: number = 20): string => {
  return text?.length > maxLength ? text.slice(0, maxLength) + '...' : text;
};
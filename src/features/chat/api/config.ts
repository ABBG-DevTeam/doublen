// Only imported by the server Route Handler. Invalid configuration disables chat, not the site.
export const getChatConfig = () => {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  const store = process.env.GEMINI_FILE_SEARCH_STORE?.trim();
  return apiKey && store && /^fileSearchStores\/[a-zA-Z0-9_-]+$/.test(store)
    ? { apiKey, store }
    : null;
};

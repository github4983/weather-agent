export const lmstudioModel = {
  url: process.env.LMSTUDIO_BASE_URL || 'http://100.78.95.83:20001/v1',
  id: process.env.MODEL || 'lmstudio/qwen/qwen3-30b-a3b-2507',
  apiKey: process.env.LMSTUDIO_API_KEY,
};

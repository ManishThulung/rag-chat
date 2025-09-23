import "server-only";

import OpenAI from "openai";

const openAIClient = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY,
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
});

export { openAIClient };

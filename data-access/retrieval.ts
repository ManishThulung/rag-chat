"use server";
import "server-only";

import { embeddings } from "@/lib/embedding";
import { openAIClient } from "@/lib/openai";
import { QdrantVectorStore } from "@langchain/qdrant";
import { ChatCompletionMessageParam } from "openai/resources/index.mjs";

export const pdfRetrieval = async (query: string) => {
  const vectorStore = await QdrantVectorStore.fromExistingCollection(
    embeddings,
    {
      url: "http://localhost:6333",
      collectionName: "chat-collection",
    }
  );

  const vectorSearcher = vectorStore.asRetriever({ k: 3 });
  const res = await vectorSearcher.invoke(query);

  const SYSTEM_PROMPT = `
  You are an AI assistant who helps in resolving doubts and answering questions only based on the given pdf context with the content and the page number. 
  If the question is out of the context then do not answer it.

  Context:
  ${JSON.stringify(res)}
  `;

  const messages: ChatCompletionMessageParam[] = [
    { role: "system", content: SYSTEM_PROMPT },
    { role: "user", content: query },
  ];

  const response: any = await openAIClient.chat.completions.create({
    model: "gemini-2.5-flash",
    messages: messages,
    // max_tokens: 10000, // Add token limit
    // temperature: 0.1, // Lower temperature for more consistent responses
  });

  return {
    message: null,
    data: {
      id: (Date.now() + 1).toString(),
      content: response.choices[0].message.content,
      sender: "ai",
    },
    status: 201,
    success: true,
  };
};

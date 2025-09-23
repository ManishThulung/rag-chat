"use server";
import "server-only";

import { embeddings } from "@/lib/connection/embedding";
import { openAIClient } from "@/lib/connection/openai";
import { QdrantVectorStore } from "@langchain/qdrant";
import { ChatCompletionMessageParam } from "openai/resources/index.mjs";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/next-auth";
import { redirect } from "next/navigation";
import { prisma } from "@/prisma/db";
import { ChatSender } from "@prisma/client";
import { clientQdrant } from "@/lib/connection/qdrant";

export const pdfRetrieval = async (query: string, chatId: string) => {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) redirect("/login");

  const QUERY_IMPROVEMENT_SYSTEM_PROMPT = `
    You are an AI assistant that improves user queries before they are processed.
    Your tasks include:
    - Correcting grammar and spelling mistakes
    - Expanding abbreviations when helpful
    - Adding relevant context if the query is vague
    - Rephrasing the query to be clearer and more precise
    - Preserving the original intent of the user at all times

    Return only the improved query text, nothing else.
  `;

  const queryMessages: ChatCompletionMessageParam[] = [
    { role: "system", content: QUERY_IMPROVEMENT_SYSTEM_PROMPT },
    { role: "user", content: query },
  ];

  const queryRes: any = await openAIClient.chat.completions.create({
    model: "gemini-2.5-flash",
    messages: queryMessages,
  });

  const newQuery = queryRes.choices[0].message.content;

  const vectorStore = await QdrantVectorStore.fromExistingCollection(
    embeddings,
    {
      client: clientQdrant,
      collectionName: `chat-collection-${session.user.id}`,
    }
  );

  const vectorSearcher = vectorStore.asRetriever({ k: 3 });
  const res = await vectorSearcher.invoke(newQuery);

  const SYSTEM_PROMPT = `
  You are an AI assistant who helps in resolving doubts and answering questions only based on the given pdf context with the content and the page number. 
  If the question is out of the context then do not answer it.

  Context:
  ${JSON.stringify(res)}
  `;

  const messages: ChatCompletionMessageParam[] = [
    { role: "system", content: SYSTEM_PROMPT },
    { role: "user", content: newQuery },
  ];

  const response: any = await openAIClient.chat.completions.create({
    model: "gemini-2.5-flash",
    messages: messages,
    // max_tokens: 10000, // Add token limit
    // temperature: 0.1, // Lower temperature for more consistent responses
  });

  await prisma.chatHistory.create({
    data: {
      content: query,
      sender: ChatSender.USER,
      chatId,
    },
  });

  const history = await prisma.chatHistory.create({
    data: {
      content: response.choices[0].message.content,
      sender: ChatSender.AI,
      chatId,
    },
  });
  return {
    message: null,
    data: history,
    status: 201,
    success: true,
  };
};

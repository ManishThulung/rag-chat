"use server";
import "server-only";

import { embeddings } from "@/lib/embedding";
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { QdrantVectorStore } from "@langchain/qdrant";
import { QdrantClient } from "@qdrant/js-client-rest";
import { PuppeteerWebBaseLoader } from "@langchain/community/document_loaders/web/puppeteer";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/next-auth";
import { redirect } from "next/navigation";
import { prisma } from "@/prisma/db";
import { ChatSender } from "@prisma/client";

export const isCollectionExist = async () => {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) redirect("/login");

  const client = new QdrantClient({ host: "localhost", port: 6333 });
  const res = await client.collectionExists(
    `chat-collection-${session.user?.id}`
  );
  if (res.exists) {
    const chat = await prisma.chat.findFirst({
      where: {
        createdBy: session.user.id,
      },
    });
    if (!chat) throw new Error("chat not found");
    const history = await prisma.chatHistory.findMany({
      where: {
        chatId: chat.id,
      },
      orderBy: {
        createdAt: "asc",
      },
    });
    return {
      message: "chats found.",
      data: history,
      status: 200,
      success: true,
    };
  }
  return {
    message: "no chats available.",
    data: null,
    status: 404,
    success: false,
  };
};

export const pdfIndexer = async (payload: Blob | string) => {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) redirect("login");

  let loader;
  if (payload instanceof Blob) {
    loader = new PDFLoader(payload);
  } else {
    loader = new PuppeteerWebBaseLoader(payload, {
      // required params = ...
      // optional params = ...
    });
  }
  const docs = await loader.load();

  const vectorStore = await QdrantVectorStore.fromDocuments(docs, embeddings, {
    url: "http://localhost:6333",
    collectionName: `chat-collection-${session.user.id}`,
  });
  if (!vectorStore) {
    return {
      message: "something went wrong.",
      data: null,
      status: 400,
      success: true,
    };
  }

  const chat = await prisma.chat.create({
    data: {
      title: "pdf chatter",
      createdBy: session.user.id,
    },
  });

  if (chat) {
    const data = await prisma.chatHistory.create({
      data: {
        content:
          "Already uploaded the file, you can now start chating with me.",
        chatId: chat.id,
        sender: ChatSender.AI,
      },
    });

    return {
      message: "context uploaded successfully.",
      data,
      status: 201,
      success: true,
    };
  }
  return {
    message: "something went wrong.",
    data: null,
    status: 400,
    success: false,
  };
};

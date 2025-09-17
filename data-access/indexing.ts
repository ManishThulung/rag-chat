"use server";
import "server-only";

import { embeddings } from "@/lib/embedding";
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { QdrantVectorStore } from "@langchain/qdrant";
import { QdrantClient } from "@qdrant/js-client-rest";

export const isCollectionExist = async () => {
  const client = new QdrantClient({ host: "localhost", port: 6333 });
  return await client.collectionExists("chat-collection");
};

export const pdfIndexer = async (pdf: Blob) => {
  const loader = new PDFLoader(pdf);
  const docs = await loader.load();

  const vectorStore = await QdrantVectorStore.fromDocuments(docs, embeddings, {
    url: "http://localhost:6333",
    collectionName: "chat-collection",
  });
  if (!vectorStore) {
    return {
      message: "something went wrong.",
      data: null,
      status: 400,
      success: true,
    };
  }
  return {
    message: "pdf uploaded successfully.",
    data: null,
    status: 201,
    success: false,
  };
};

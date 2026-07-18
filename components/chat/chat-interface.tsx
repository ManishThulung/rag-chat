"use client";

import type React from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { FileText, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PdfUploader } from "./pdf-uploader";
import { pdfRetrieval } from "@/data-access/retrieval";
import AIResponse from "./response-parser";
import { ChatHistory, ChatSender } from "@prisma/client";
import { ThinkingDots } from "../ui/thinking-dots";

export interface IIndexing {
  loading: boolean;
  success: boolean;
}
interface IProps {
  indexingExist: boolean;
  history: ChatHistory[];
}

export function ChatInterface({ indexingExist, history }: IProps) {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [messages, setMessages] = useState<ChatHistory[]>(history);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState<boolean>(false);
  const [indexing, setIndexing] = useState<IIndexing>({
    loading: false,
    success: indexingExist,
  });

  const chatDiv = useRef<HTMLDivElement>(null);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    setLoading(true);
    setInputValue("");
    setMessages((prev) => [
      ...prev,
      {
        id: (Date.now() + 1).toString(),
        content: inputValue,
        sender: ChatSender.USER,
        createdAt: new Date(),
        chatId: history[0]?.chatId,
      },
    ]);

    try {
      const res = await pdfRetrieval(inputValue, history[0].chatId);
      setMessages((prev) => [...prev, res.data]);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  useEffect(() => {
    chatDiv.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex h-screen bg-background">
      {/* Left Panel - PDF Upload */}
      <PdfUploader
        setMessages={setMessages}
        // setUploaderLoading={setUploaderLoading}
        uploadedFile={uploadedFile}
        setUploadedFile={setUploadedFile}
        setIndexing={setIndexing}
      />

      {/* Right Panel - Chat Interface */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="p-4 border-b border-border bg-card">
          <h1 className="text-xl font-semibold text-card-foreground">
            PDF Chat Assistant
          </h1>
          <p className="text-sm text-muted-foreground">
            {uploadedFile
              ? `Discussing: ${uploadedFile.name}`
              : "Upload a PDF to start chatting"}
          </p>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <>
            {indexing.loading ? (
              <ThinkingDots status="Uploading file" />
            ) : (
              <>
                {messages.length === 0 ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center text-muted-foreground">
                      <div className="w-16 h-16 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
                        <FileText className="w-8 h-8" />
                      </div>
                      <p className="text-lg font-medium mb-2">Ready to chat!</p>
                      <p className="text-sm">
                        Upload a PDF document to start asking questions and
                        discussing its content.
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={cn(
                          "flex",
                          message.sender === ChatSender.AI
                            ? "justify-start mb-10"
                            : "justify-end"
                        )}
                      >
                        <div
                          ref={chatDiv}
                          className={cn(
                            "max-w-[80%] rounded-xl px-4 py-3 shadow-sm",
                            message.sender === ChatSender.USER
                              ? "bg-accent text-accent-foreground"
                              : "bg-card text-card-foreground border border-border"
                          )}
                        >
                          <AIResponse content={message.content} />
                        </div>
                      </div>
                    ))}
                    {loading && <ThinkingDots status="Thinking" />}
                  </>
                )}
              </>
            )}
          </>
        </div>

        {/* Message Input */}
        <div className="p-4 border-t border-border bg-card">
          <div className="flex gap-2">
            <Textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder={
                uploadedFile
                  ? "Ask a question about your PDF..."
                  : "Upload a PDF first to start chatting..."
              }
              // disabled={indexing.loading || !indexing.success || loading}
              disabled={indexing.loading || !indexing.success}
              className="flex-1 min-h-[44px] max-h-32 resize-none bg-input"
              rows={1}
            />
            <Button
              onClick={handleSendMessage}
              disabled={
                !inputValue.trim() || indexing.loading || !indexing.success
                // loading
              }
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
              size="sm"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

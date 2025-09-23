"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { pdfIndexer } from "@/data-access/indexing";
import { cn } from "@/lib/utils";
import { FileText, Upload, X } from "lucide-react";
import React, { FocusEvent, useRef, useState } from "react";
import { IIndexing } from "./chat-interface";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { ChatHistory } from "@prisma/client";

interface IProps {
  setIndexing: React.Dispatch<React.SetStateAction<IIndexing>>;
  setUploadedFile: React.Dispatch<React.SetStateAction<File | null>>;
  uploadedFile: File | null;
  setMessages: React.Dispatch<React.SetStateAction<ChatHistory[]>>;
}

export const PdfUploader = ({
  setIndexing,
  setUploadedFile,
  uploadedFile,
  setMessages,
}: IProps) => {
  const [link, setLink] = useState<string | undefined>(undefined);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (file: File) => {
    apiCall(file);
  };

  const handleInputBlur = async (
    event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const value = event.target.value;
    if (value.length > 5) {
      apiCall(value);
    }
  };

  const apiCall = async (value: File | string) => {
    let res: any;
    setIndexing((prev) => ({ ...prev, loading: true }));

    if (value instanceof File) {
      if (value.type === "application/pdf") {
        const blob = new Blob([value], { type: "application/pdf" });
        res = await pdfIndexer(blob);
        if (res.success) {
          setUploadedFile(value);
        }
      }
    } else {
      res = await pdfIndexer(value);
    }
    setMessages((prev) => [...prev, res.data]);

    setIndexing({ success: res.success, loading: false });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const removeFile = () => {
    setUploadedFile(null);
    // setMessages([]);
  };

  return (
    <div className="w-full md:w-[30%] p-4 border-r border-border">
      <Card className="h-full bg-card">
        <div className="p-6 h-full flex flex-col gap-16">
          <div className="flex flex-col">
            <h2 className="text-xl font-semibold text-card-foreground mb-4">
              Document Upload
            </h2>

            {!uploadedFile ? (
              <div
                className={cn(
                  "border-2 border-dashed rounded-xl transition-colors cursor-pointer",
                  "flex flex-col items-center justify-center gap-4 p-8",
                  isDragOver
                    ? "border-accent bg-accent/5"
                    : "border-border hover:border-accent/50 hover:bg-accent/5"
                )}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="w-12 h-12 text-muted-foreground" />
                <div className="text-center">
                  <p className="text-lg font-medium text-card-foreground mb-2">
                    Drop your PDF here
                  </p>
                  <p className="text-sm text-muted-foreground">
                    or click to browse files
                  </p>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf"
                  onChange={handleFileInputChange}
                  className="hidden"
                />
              </div>
            ) : (
              <div className="flex flex-col">
                <div className="bg-muted rounded-xl p-4 mb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <FileText className="w-8 h-8 text-accent" />
                      <div>
                        <p className="font-medium text-card-foreground truncate">
                          {uploadedFile.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={removeFile}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex-1 bg-muted/50 rounded-xl p-4 flex items-center justify-center">
                  <div className="text-center text-muted-foreground">
                    <FileText className="w-16 h-16 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">PDF Preview</p>
                    <p className="text-xs">
                      Full PDF viewer would be implemented here
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* text input */}
          <div className="flex flex-col gap-4">
            <Label>Website Link</Label>
            <Textarea
              value={link}
              onChange={(e) => setLink(e.target.value)}
              onBlur={handleInputBlur}
            />
          </div>
        </div>
      </Card>
    </div>
  );
};

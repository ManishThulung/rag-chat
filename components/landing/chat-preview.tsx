import { Card } from "@/components/ui/card";

export const ChatPreview = () => {
  const messages = [
    {
      type: "user",
      content: "What are the main points discussed in this document?",
    },
    {
      type: "ai",
      content:
        "Based on the document, here are the key points:\n\n1. **Overview**: The document covers AI implementation strategies\n2. **Benefits**: Improved efficiency and cost reduction\n3. **Timeline**: 6-month implementation plan\n\nWould you like me to elaborate on any of these points?",
    },
    {
      type: "user",
      content: "Tell me more about the timeline",
    },
  ];

  return (
    <section className="py-24 px-6 bg-gradient-subtle">
      <div className="max-w-4xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            See It in Action
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience natural conversations with your documents. Ask questions,
            get summaries, and extract insights effortlessly.
          </p>
        </div>

        <Card className="max-w-2xl mx-auto p-6 bg-card shadow-medium">
          <div className="space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.type === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] p-4 rounded-2xl ${
                    message.type === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  <div className="text-sm whitespace-pre-line">
                    {message.content}
                  </div>
                </div>
              </div>
            ))}
            <div className="flex justify-start">
              <div className="bg-muted p-4 rounded-2xl">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                  <div
                    className="w-2 h-2 bg-primary rounded-full animate-bounce"
                    style={{ animationDelay: "0.1s" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-primary rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

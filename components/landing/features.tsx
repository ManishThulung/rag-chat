import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export const Features = () => {
  const features = [
    {
      icon: "/pdf-icon.jpg",
      title: "Upload PDFs",
      description:
        "Drag and drop your PDF documents to start chatting instantly. Extract insights, ask questions, and get summaries from any PDF content.",
      action: "Upload PDF",
    },
    {
      icon: "/website-icon.jpg",
      title: "Chat with Websites",
      description:
        "Paste any website URL and have intelligent conversations with the content. Perfect for research, analysis, and quick information extraction.",
      action: "Add Website",
    },
  ];

  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Two Simple Ways to Get Started
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Whether you have documents or web content, our AI makes it easy to
            extract insights and get answers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-8 bg-gradient-card border-0 shadow-soft hover:shadow-medium transition-smooth hover:scale-105"
            >
              <div className="space-y-6">
                <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-soft">
                  <Image
                    src={feature.icon}
                    alt={`${feature.title} icon`}
                    className="w-full h-full object-cover"
                    height={64}
                    width={64}
                  />
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
                <Button variant="outline" className="w-full">
                  {feature.action}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

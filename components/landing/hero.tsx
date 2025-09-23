import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center bg-gradient-subtle px-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="text-center lg:text-left space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Chat with Your
              <span className="bg-[#4E9EFF] bg-clip-text text-transparent">
                {" "}
                Documents
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Upload PDFs or paste website links and have intelligent
              conversations with your content. Get instant answers, summaries,
              and insights powered by AI.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link href={"/chat"}>
              <Button variant="hero" size="lg" className="text-lg px-8 py-4">
                Start Chatting
              </Button>
            </Link>
            <Button variant="soft" size="lg" className="text-lg px-8 py-4">
              Watch Demo
            </Button>
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-primary rounded-3xl blur-3xl opacity-20 animate-pulse"></div>
          <Image
            src={"/hero-image.jpg"}
            alt="AI-powered document analysis visualization"
            className="relative z-10 w-full h-auto rounded-3xl shadow-medium"
            width={300}
            height={250}
          />
        </div>
      </div>
    </section>
  );
};

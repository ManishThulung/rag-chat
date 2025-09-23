import { ChatPreview } from "@/components/landing/chat-preview";
import { Features } from "@/components/landing/features";
import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Features />
        <ChatPreview />
      </main>
    </div>
  );
}

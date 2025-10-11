import { useEffect, useState } from "react";

export function ThinkingDots({ status }: { status: string }) {
  const [dots, setDots] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length < 3 ? prev + "." : ""));
    }, 500); // speed of animation
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-muted-foreground animate-pulse font-medium">
      {status}
      {dots}
    </div>
  );
}

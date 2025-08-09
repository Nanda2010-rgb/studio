"use client";

import { useState, useEffect, useMemo } from 'react';
import { tagMotivationalAspect, type TagMotivationalAspectOutput } from '@/ai/flows/tag-motivational-aspect';
import { QuoteCard } from '@/components/quote-card';
import { useToast } from '@/hooks/use-toast';

const quotes = [
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
    { text: "Your time is limited, so don't waste it living someone else's life.", author: "Steve Jobs" },
    { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
    { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
    { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
    { text: "What you get by achieving your goals is not as important as what you become by achieving your goals.", author: "Zig Ziglar" },
];

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [motivationalAspect, setMotivationalAspect] = useState<TagMotivationalAspectOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const currentQuote = useMemo(() => quotes[currentIndex], [currentIndex]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % quotes.length);
    }, 10000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let isCancelled = false;
    
    const fetchAspect = async () => {
      setIsLoading(true);
      try {
        const result = await tagMotivationalAspect({ quote: currentQuote.text });
        if (!isCancelled) {
          setMotivationalAspect(result);
        }
      } catch (error) {
        console.error("Error fetching motivational aspect:", error);
        if (!isCancelled) {
            setMotivationalAspect({aspect: 'Inspiration', reasoning: 'This quote is generally inspiring.'}); // Fallback
            toast({
                title: "AI Error",
                description: "Could not generate motivational aspect. Using fallback.",
                variant: "destructive",
            });
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    fetchAspect();
    
    return () => {
        isCancelled = true;
    }
  }, [currentQuote, toast]);

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 sm:p-8 relative overflow-hidden">
       <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/10 via-background to-accent/10 -z-0" />
      <div className="z-10 flex flex-col items-center justify-center">
        <h1 className="text-5xl font-headline font-bold text-primary mb-2 text-center">
          MotivateNow
        </h1>
        <p className="text-muted-foreground mb-12 text-center">
          Your daily dose of inspiration, refreshed.
        </p>
        <QuoteCard
          quote={currentQuote.text}
          author={currentQuote.author}
          aspect={motivationalAspect?.aspect ?? null}
          isLoading={isLoading}
        />
      </div>
       <footer className="absolute bottom-4 text-center text-sm text-muted-foreground z-10">
        Powered by GenAI. Quotes refresh every 10 seconds.
      </footer>
    </main>
  );
}

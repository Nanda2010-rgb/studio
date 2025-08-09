"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

interface QuoteCardProps {
  quote: string;
  author: string;
  aspect: string | null;
  isLoading: boolean;
}

export function QuoteCard({ quote, author, aspect, isLoading }: QuoteCardProps) {
  const [isContentVisible, setIsContentVisible] = useState(false);

  useEffect(() => {
    if (!isLoading) {
      // Use a timeout to allow the DOM to update before starting the fade-in animation
      const timer = setTimeout(() => setIsContentVisible(true), 100);
      return () => clearTimeout(timer);
    } else {
      setIsContentVisible(false);
    }
  }, [isLoading]);

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-2xl bg-card/70 backdrop-blur-sm border-primary/20">
      <div className="min-h-[250px] flex flex-col justify-center">
        <CardContent className={cn(
          "pt-8 pb-6 transition-opacity duration-1000 ease-in-out",
          isContentVisible ? "opacity-100" : "opacity-0"
        )}>
          <blockquote className="text-center">
            <p className="text-2xl font-headline md:text-3xl text-foreground mb-4 font-semibold">
              “{quote}”
            </p>
            <footer className="text-lg text-muted-foreground font-body">
              — {author}
            </footer>
          </blockquote>
        </CardContent>
        <CardFooter className="flex justify-center pb-8">
          <div className={cn(
            "transition-opacity duration-1000 ease-in-out",
            isContentVisible ? "opacity-100" : "opacity-0"
          )}>
            {isLoading || !aspect ? (
              <Skeleton className="h-7 w-28 rounded-full" />
            ) : (
              <Badge variant="default" className="bg-accent text-accent-foreground hover:bg-accent/90 px-4 py-2 text-sm font-bold capitalize shadow-md">
                {aspect}
              </Badge>
            )}
          </div>
        </CardFooter>
      </div>
    </Card>
  );
}

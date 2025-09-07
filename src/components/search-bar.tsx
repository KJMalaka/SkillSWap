"use client";

import { useState, useTransition, useRef, useEffect } from "react";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { aiServiceAutoSuggest } from "@/ai/flows/ai-service-auto-suggest";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export function SearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isPending, startTransition] = useTransition();
  const [popoverOpen, setPopoverOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newQuery = e.target.value;
    setQuery(newQuery);

    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
    }

    if (newQuery.length > 1) {
      debounceTimeout.current = setTimeout(() => {
        startTransition(async () => {
          const { suggestions } = await aiServiceAutoSuggest({ query: newQuery });
          setSuggestions(suggestions);
          if (suggestions.length > 0) {
            setPopoverOpen(true);
          } else {
            setPopoverOpen(false);
          }
        });
      }, 300);
    } else {
      setSuggestions([]);
      setPopoverOpen(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    setPopoverOpen(false);
    // You could trigger a search here, e.g., router.push(`/services?q=${suggestion}`);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (query.trim()) {
      // router.push(`/services?q=${query.trim()}`);
      console.log(`Searching for: ${query.trim()}`);
      setPopoverOpen(false);
    }
  };

  return (
    <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
      <PopoverTrigger asChild>
        <form onSubmit={handleSubmit} className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            ref={inputRef}
            value={query}
            onChange={handleInputChange}
            placeholder="Search for services..."
            className="w-full pl-9 pr-16 bg-background"
            aria-label="Search services"
          />
          <div className="absolute inset-y-0 right-1.5 flex items-center">
            <kbd className="pointer-events-none hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
              <span className="text-xs">⌘</span>K
            </kbd>
          </div>
        </form>
      </PopoverTrigger>
      <PopoverContent
        className="w-[--radix-popover-trigger-width] p-1"
        align="start"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        {isPending && <div className="p-2 text-sm text-muted-foreground">Searching...</div>}
        {!isPending && suggestions.length > 0 && (
          <div className="flex flex-col space-y-1">
            {suggestions.map((suggestion, index) => (
              <Button
                key={index}
                variant="ghost"
                className="justify-start font-normal"
                onClick={() => handleSuggestionClick(suggestion)}
              >
                {suggestion}
              </Button>
            ))}
          </div>
        )}
        {!isPending && query.length > 1 && suggestions.length === 0 && (
          <div className="p-2 text-sm text-center text-muted-foreground">No suggestions found.</div>
        )}
      </PopoverContent>
    </Popover>
  );
}

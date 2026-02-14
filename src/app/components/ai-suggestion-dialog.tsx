"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Icons } from "./icons";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { IntelligentErrorSuggestionsOutput } from "@/ai/flows/intelligent-error-suggestions-flow";

type AiSuggestionDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  suggestions: IntelligentErrorSuggestionsOutput;
};

export default function AiSuggestionDialog({
  open,
  onOpenChange,
  suggestions,
}: AiSuggestionDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Icons.brain className="text-primary"/>
            AI Debugging Assistant
          </DialogTitle>
          <DialogDescription>
            Here are some explanations, suggestions, and best practices to help you debug.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[70vh] pr-4">
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Explanation</h3>
              <p className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-md">
                {suggestions.explanation}
              </p>
            </div>
            
            {suggestions.suggestions.length > 0 && (
              <div>
                <h3 className="font-semibold mb-2">Suggestions</h3>
                <Accordion type="single" collapsible className="w-full">
                  {suggestions.suggestions.map((suggestion, index) => (
                    <AccordionItem value={`item-${index}`} key={index}>
                      <AccordionTrigger>{suggestion.description}</AccordionTrigger>
                      <AccordionContent>
                        {suggestion.codeSnippet ? (
                            <pre className="text-sm font-code p-3 rounded-md bg-muted/50 whitespace-pre-wrap">
                                <code>{suggestion.codeSnippet}</code>
                            </pre>
                        ) : (
                            <p className="text-sm text-muted-foreground">No code snippet provided.</p>
                        )}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            )}
            
            {suggestions.bestPractices.length > 0 && (
                <div>
                    <h3 className="font-semibold mb-2">Best Practices</h3>
                    <ul className="list-disc pl-5 space-y-2">
                        {suggestions.bestPractices.map((practice, index) => (
                            <li key={index} className="text-sm text-muted-foreground">
                                {practice}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}

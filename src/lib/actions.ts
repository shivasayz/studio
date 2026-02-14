"use server";

import {
  intelligentErrorSuggestions as intelligentErrorSuggestionsFlow,
  type IntelligentErrorSuggestionsInput,
  type IntelligentErrorSuggestionsOutput,
} from "@/ai/flows/intelligent-error-suggestions-flow";

export async function getIntelligentErrorSuggestions(
  input: IntelligentErrorSuggestionsInput
): Promise<IntelligentErrorSuggestionsOutput> {
  return await intelligentErrorSuggestionsFlow(input);
}

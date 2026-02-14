"use server";

import {
  generateServerCode as generateServerCodeFlow,
  type ServerCodeGeneratorInput,
  type ServerCodeGeneratorOutput,
} from "@/ai/flows/server-code-generator-flow";
import {
  intelligentErrorSuggestions as intelligentErrorSuggestionsFlow,
  type IntelligentErrorSuggestionsInput,
  type IntelligentErrorSuggestionsOutput,
} from "@/ai/flows/intelligent-error-suggestions-flow";

export async function generateServerCode(
  input: ServerCodeGeneratorInput
): Promise<ServerCodeGeneratorOutput> {
  return await generateServerCodeFlow(input);
}

export async function getIntelligentErrorSuggestions(
  input: IntelligentErrorSuggestionsInput
): Promise<IntelligentErrorSuggestionsOutput> {
  return await intelligentErrorSuggestionsFlow(input);
}

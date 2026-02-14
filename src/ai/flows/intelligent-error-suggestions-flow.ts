'use server';
/**
 * @fileOverview This file implements a Genkit flow for providing intelligent error suggestions.
 *
 * - intelligentErrorSuggestions - A function that analyzes user code and API request configurations
 *   to provide error explanations, suggestions, and best practices.
 * - IntelligentErrorSuggestionsInput - The input type for the intelligentErrorSuggestions function.
 * - IntelligentErrorSuggestionsOutput - The return type for the intelligentErrorSuggestions function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input Schema
const IntelligentErrorSuggestionsInputSchema = z.object({
  serverCode: z.object({
    language: z.string().describe('The programming language of the server code (e.g., "JavaScript", "Python").'),
    code: z.string().describe('The server-side code snippet.'),
  }).describe('The server-side code to be analyzed.'),
  requestConfig: z.object({
    method: z.enum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH']).describe('The HTTP method of the API request.'),
    url: z.string().url().describe('The URL endpoint of the API request.'),
    headers: z.string().describe('A JSON string representing the headers of the API request (e.g., {"Authorization": "Bearer token", "Content-Type": "application/json"}).'),
    payload: z.string().optional().describe('A JSON string representing the request body payload (for POST/PUT/PATCH requests).'),
  }).describe('The configuration of the API request.'),
  errorMessage: z.string().optional().describe('The error message received, if any.'),
  contextDescription: z.string().optional().describe('A description of what the user was trying to achieve or the context of the problem.'),
});
export type IntelligentErrorSuggestionsInput = z.infer<typeof IntelligentErrorSuggestionsInputSchema>;

// Output Schema
const IntelligentErrorSuggestionsOutputSchema = z.object({
  explanation: z.string().describe('A detailed explanation of the identified issue.'),
  suggestions: z.array(z.object({
    description: z.string().describe('A description of the suggested fix or improvement.'),
    codeSnippet: z.string().optional().describe('An optional code snippet demonstrating the suggested fix.'),
  })).describe('An array of suggested fixes or improvements.'),
  bestPractices: z.array(z.string()).describe('An array of relevant best practices for the identified problem or API development in general.'),
});
export type IntelligentErrorSuggestionsOutput = z.infer<typeof IntelligentErrorSuggestionsOutputSchema>;

// Wrapper function to call the flow
export async function intelligentErrorSuggestions(
  input: IntelligentErrorSuggestionsInput
): Promise<IntelligentErrorSuggestionsOutput> {
  return intelligentErrorSuggestionsFlow(input);
}

// Define the Genkit prompt
const intelligentErrorPrompt = ai.definePrompt({
  name: 'intelligentErrorPrompt',
  input: { schema: IntelligentErrorSuggestionsInputSchema },
  output: { schema: IntelligentErrorSuggestionsOutputSchema },
  prompt: `You are an expert backend developer and debugger. Your task is to analyze user-provided server code, API request configurations, and an optional error message. Provide a detailed explanation of any potential issues, concrete suggestions for fixing them, and relevant best practices.

The user is a beginner developer trying to understand APIs and backend development. Your explanations should be clear, concise, and beginner-friendly.

---
User's Goal/Context: {{{contextDescription}}}

---
API Request Configuration:
Method: {{{requestConfig.method}}}
URL: {{{requestConfig.url}}}
Headers: {{{requestConfig.headers}}}
{{#if requestConfig.payload}}Payload: {{{requestConfig.payload}}}{{/if}}

---
Server Code (Language: {{{serverCode.language}}}):
\`\`\`{{{serverCode.language}}}
{{{serverCode.code}}}
\`\`\`

---
{{#if errorMessage}}Error Message:
{{{errorMessage}}}
{{/if}}

---
Analyze the provided information and generate a JSON response based on the output schema. Focus on common API development pitfalls, such as incorrect headers, wrong payload structure, authentication issues, routing errors, or server-side logic bugs that could be inferred from the request/code. If no explicit error message is provided, analyze for potential issues or areas for improvement.
`,
});

// Define the Genkit flow
const intelligentErrorSuggestionsFlow = ai.defineFlow(
  {
    name: 'intelligentErrorSuggestionsFlow',
    inputSchema: IntelligentErrorSuggestionsInputSchema,
    outputSchema: IntelligentErrorSuggestionsOutputSchema,
  },
  async (input) => {
    const { output } = await intelligentErrorPrompt(input);
    return output!;
  }
);

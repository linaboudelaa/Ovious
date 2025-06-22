// Implemented image diagnosis flow.

'use server';

/**
 * @fileOverview Image diagnosis flow for classifying potential skin conditions and providing advice.
 *
 * - imageDiagnosis - A function that handles the image diagnosis process.
 * - ImageDiagnosisInput - The input type for the imageDiagnosis function.
 * - ImageDiagnosisOutput - The return type for the imageDiagnosis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImageDiagnosisInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the skin issue, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ImageDiagnosisInput = z.infer<typeof ImageDiagnosisInputSchema>;

const SingleDiagnosisSchema = z.object({
  condition: z.string().describe('The name of the potential skin issue identified.'),
  confidence: z
    .number()
    .describe('Confidence score (0-1) of how well the image matches the potential issue.'),
  firstAidAdvice: z.string().describe('General, safe, first-aid suggestions.'),
  whenToSeeDoctor: z
    .string()
    .describe('Guidance on when to see a healthcare professional.'),
});

const ImageDiagnosisOutputSchema = z.object({
  diagnoses: z
    .array(SingleDiagnosisSchema)
    .max(2)
    .describe(
      'A list of up to two potential issues for the skin condition, ordered by likelihood.'
    ),
});
export type ImageDiagnosisOutput = z.infer<typeof ImageDiagnosisOutputSchema>;

export async function imageDiagnosis(
  input: ImageDiagnosisInput
): Promise<ImageDiagnosisOutput> {
  return imageDiagnosisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'imageDiagnosisPrompt',
  model: 'googleai/gemini-1.5-flash-latest',
  input: {schema: ImageDiagnosisInputSchema},
  output: {schema: ImageDiagnosisOutputSchema},
  prompt: `You are an AI assistant for a wellness app. Your role is to analyze images of skin issues and provide helpful, informational suggestions. This is not a medical diagnosis.

Based on the provided image, identify up to two potential skin issues. For each potential issue, provide:
1. A brief, general description of the potential issue.
2. General, safe, first-aid suggestions (e.g., "keep the area clean and dry").
3. A clear recommendation on when it would be wise to consult a healthcare professional.

Provide a confidence score (0-1) indicating how well the image matches the potential issue.

Disclaimer: Your analysis is for informational purposes only and is not a substitute for professional medical advice.

Image: {{media url=photoDataUri}}
  `,
});

const imageDiagnosisFlow = ai.defineFlow(
  {
    name: 'imageDiagnosisFlow',
    inputSchema: ImageDiagnosisInputSchema,
    outputSchema: ImageDiagnosisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

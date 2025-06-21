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
  condition: z.string().describe('Potential condition classification.'),
  confidence: z
    .number()
    .describe('Confidence level of the classification (0-1).'),
  firstAidAdvice: z.string().describe('First-aid advice for the condition.'),
  whenToSeeDoctor: z
    .string()
    .describe('Recommendations on when to consult a doctor.'),
});

const ImageDiagnosisOutputSchema = z.object({
  diagnoses: z
    .array(SingleDiagnosisSchema)
    .max(2)
    .describe(
      'A list of up to two potential diagnoses for the skin condition, ordered by likelihood.'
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
  prompt: `You are an AI assistant specializing in image-based diagnosis of skin conditions.

  Analyze the provided image and provide a list of up to two potential condition classifications, ordered from most likely to least likely. For each condition, provide first-aid advice, and recommendations on when to see a doctor.
  Respond with a confidence level (0-1) for each condition classification.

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

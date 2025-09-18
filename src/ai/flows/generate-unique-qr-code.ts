// src/ai/flows/generate-unique-qr-code.ts
'use server';

/**
 * @fileOverview Generates a unique QR code for each class session.
 *
 * This file exports:
 * - `generateUniqueQrCode`: An async function that generates a unique QR code for a class session.
 * - `GenerateUniqueQrCodeInput`: The input type for the `generateUniqueQrCode` function.
 * - `GenerateUniqueQrCodeOutput`: The output type for the `generateUniqueQrCode` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import crypto from 'crypto';

const GenerateUniqueQrCodeInputSchema = z.object({
  classSessionId: z.string().describe('A unique identifier for the class session.'),
  className: z.string().describe('The name of the class.'),
  teacherName: z.string().describe('The name of the teacher.'),
  timestamp: z.number().describe('The timestamp of the class session.'),
});
export type GenerateUniqueQrCodeInput = z.infer<typeof GenerateUniqueQrCodeInputSchema>;

const GenerateUniqueQrCodeOutputSchema = z.object({
  qrCodeData: z.string().describe('The unique QR code data for the class session.'),
});
export type GenerateUniqueQrCodeOutput = z.infer<typeof GenerateUniqueQrCodeOutputSchema>;

export async function generateUniqueQrCode(input: GenerateUniqueQrCodeInput): Promise<GenerateUniqueQrCodeOutput> {
  return generateUniqueQrCodeFlow(input);
}

const generateUniqueQrCodeFlow = ai.defineFlow(
  {
    name: 'generateUniqueQrCodeFlow',
    inputSchema: GenerateUniqueQrCodeInputSchema,
    outputSchema: GenerateUniqueQrCodeOutputSchema,
  },
  async input => {
    // Generate a pseudorandom string using the class session ID and a timestamp.
    const dataString = JSON.stringify(input);
    const hash = crypto.createHash('sha256').update(dataString).digest('hex');

    // Create the QR code data.
    const qrCodeData = `CLASS_SESSION:${hash}`;

    return {qrCodeData};
  }
);

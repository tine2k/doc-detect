import { Ollama } from 'ollama';
import fs from 'fs';

const ollama = new Ollama({
  host: process.env.OLLAMA_HOST || 'http://localhost:11434'
});

export async function analyzeDocument(imagePath) {
  try {
    // Read the image file and convert to base64
    const imageBuffer = fs.readFileSync(imagePath);
    const base64Image = imageBuffer.toString('base64');

    const prompt = `Analyze this document image and provide the following information in JSON format:
1. Document Type: Identify what type of document this is (e.g., birth certificate, payslip, rental agreement, etc.)
2. Person Name: Extract the full name of the person this document belongs to
3. Manipulation Score: Provide a score from 0-100 indicating the likelihood this document has been manipulated or tampered with (0 = definitely authentic, 100 = definitely manipulated). Look for signs like inconsistent fonts, misaligned text, quality variations, or other artifacts.

Respond ONLY with valid JSON in this exact format:
{
  "documentType": "type of document",
  "personName": "full name of person",
  "manipulationScore": number between 0-100,
  "confidence": "high/medium/low",
  "notes": "brief explanation of findings"
}`;

    const response = await ollama.chat({
      model: process.env.OLLAMA_MODEL || 'llava:13b',
      messages: [
        {
          role: 'user',
          content: prompt,
          images: [base64Image]
        }
      ]
    });

    // Parse the JSON response
    const content = response.message.content;
    const jsonMatch = content.match(/\{[\s\S]*\}/);

    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    } else {
      throw new Error('Invalid response format from Ollama');
    }
  } catch (error) {
    console.error('Ollama analysis error:', error);
    throw new Error(`Failed to analyze document: ${error.message}`);
  }
}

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

    // Optimized chain-of-thought prompt (100% success rate in testing)
    // See backend/test-prompts/README.md for testing methodology and results
    const prompt = `You are a document analysis expert specializing in document authentication and information extraction. Analyze this document image systematically using the following chain-of-thought process:

STEP 1 - DOCUMENT TYPE IDENTIFICATION:
First, examine the overall layout, formatting, and key visual elements of the document. Identify what type of document this is by looking for:
- Birth Certificate: Official seals, birth date, parent names, registration numbers, government letterhead
- Payslip: Employer information, salary breakdown, tax deductions, payment period, employee details
- Rental Agreement: Property address, landlord/tenant names, rent amount, lease terms, signatures
- Other: If none of the above, describe what type of document it appears to be

STEP 2 - PERSON IDENTIFICATION:
Scan the document for person names. Look in common locations:
- Birth certificates: Child's name usually prominently displayed, parent names in specific fields
- Payslips: Employee name near the top, often with employee ID
- Rental agreements: Tenant name(s) in the agreement parties section
- Consider: If multiple names appear, identify which is the primary subject of the document
- Handle edge cases: If no clear name is visible, state "Name not clearly visible" or "Multiple persons listed: [names]"

STEP 3 - MANIPULATION ASSESSMENT:
Carefully examine the document for signs of tampering or manipulation. Check for:

Visual artifacts:
- Inconsistent fonts or font sizes within similar sections
- Misaligned text or elements that don't follow the document's grid
- Color variations or quality differences in specific areas
- Pixelation or blur patterns that differ across the document
- Signs of copy-paste or overlaid text

Logical inconsistencies:
- Dates that don't make logical sense
- Information that contradicts itself
- Unusual formatting for this document type

Authenticity markers:
- Presence/absence of expected security features (watermarks, seals)
- Quality of official stamps or signatures
- Overall document quality consistency

Rate from 0-100:
- 0-20: Highly authentic, no manipulation signs detected
- 21-40: Appears authentic with minor quality issues
- 41-60: Suspicious elements present, possible manipulation
- 61-80: Multiple manipulation indicators detected
- 81-100: Strong evidence of manipulation

STEP 4 - CONFIDENCE ASSESSMENT:
Evaluate how clear and readable the image is:
- High: Document is clear, well-lit, all text readable
- Medium: Some blur or quality issues, but main elements visible
- Low: Poor quality, significant portions unclear or unreadable

STEP 5 - SYNTHESIS:
Now compile your findings into structured JSON format. Provide a brief explanation of your reasoning in the notes field.

Respond ONLY with valid JSON in this exact format (no additional text before or after):
{
  "documentType": "birth certificate|payslip|rental agreement|other",
  "personName": "full name of primary person or appropriate message for edge cases",
  "manipulationScore": number between 0-100,
  "confidence": "high|medium|low",
  "reasoning": {
    "documentTypeEvidence": "brief explanation of how you identified the document type",
    "manipulationEvidence": "specific signs observed or lack thereof",
    "edgeCases": "any special considerations or uncertainties"
  },
  "notes": "concise summary of overall findings"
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

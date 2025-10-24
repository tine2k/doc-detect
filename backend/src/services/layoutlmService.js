import fs from 'fs';
import FormData from 'form-data';
import fetch from 'node-fetch';

const LAYOUTLM_HOST = process.env.LAYOUTLM_HOST || 'http://localhost:8001';

export async function analyzeDocument(imagePath) {
  try {
    // Read the image file
    const imageBuffer = fs.readFileSync(imagePath);

    // Create form data with the image
    const formData = new FormData();
    formData.append('file', imageBuffer, {
      filename: 'document.png',
      contentType: 'image/png'
    });

    // Call the LayoutLM microservice
    console.log(`Calling LayoutLM service at ${LAYOUTLM_HOST}/analyze`);
    const response = await fetch(`${LAYOUTLM_HOST}/analyze`, {
      method: 'POST',
      body: formData,
      headers: formData.getHeaders()
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`LayoutLM service error: ${response.status} - ${errorText}`);
    }

    const result = await response.json();
    console.log('LayoutLM analysis complete:', result);

    return result;

  } catch (error) {
    console.error('LayoutLM analysis error:', error);
    throw new Error(`Failed to analyze document: ${error.message}`);
  }
}

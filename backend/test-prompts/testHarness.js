import { Ollama } from 'ollama';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ollama = new Ollama({
  host: process.env.OLLAMA_HOST || 'http://localhost:11434'
});

const model = process.env.OLLAMA_MODEL || 'llava:13b';

/**
 * Test a prompt against an image and return the results
 */
async function testPrompt(promptTemplate, imagePath, expectedResult = null) {
  try {
    console.log(`\n${'='.repeat(80)}`);
    console.log(`Testing: ${path.basename(imagePath)}`);
    console.log(`${'='.repeat(80)}\n`);

    // Read and encode image
    const imageBuffer = fs.readFileSync(imagePath);
    const base64Image = imageBuffer.toString('base64');

    const startTime = Date.now();

    // Send to Ollama
    const response = await ollama.chat({
      model: model,
      messages: [
        {
          role: 'user',
          content: promptTemplate,
          images: [base64Image]
        }
      ]
    });

    const duration = Date.now() - startTime;
    const content = response.message.content;

    console.log('Raw Response:');
    console.log(content);
    console.log(`\nProcessing time: ${duration}ms\n`);

    // Try to extract and parse JSON
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    let parsedResult = null;
    let parseSuccess = false;

    if (jsonMatch) {
      try {
        parsedResult = JSON.parse(jsonMatch[0]);
        parseSuccess = true;
        console.log('Parsed JSON:');
        console.log(JSON.stringify(parsedResult, null, 2));
      } catch (e) {
        console.error('JSON parsing failed:', e.message);
      }
    } else {
      console.error('No JSON found in response');
    }

    // Validation
    const validation = {
      hasDocumentType: parsedResult?.documentType != null,
      hasPersonName: parsedResult?.personName != null,
      hasManipulationScore: typeof parsedResult?.manipulationScore === 'number',
      manipulationScoreInRange: parsedResult?.manipulationScore >= 0 && parsedResult?.manipulationScore <= 100,
      hasConfidence: parsedResult?.confidence != null,
      hasNotes: parsedResult?.notes != null
    };

    console.log('\nValidation:');
    Object.entries(validation).forEach(([key, value]) => {
      console.log(`  ${key}: ${value ? '✓' : '✗'}`);
    });

    const allValid = Object.values(validation).every(v => v);
    console.log(`\nOverall: ${allValid ? '✓ PASS' : '✗ FAIL'}`);

    return {
      imagePath: path.basename(imagePath),
      duration,
      rawResponse: content,
      parsedResult,
      parseSuccess,
      validation,
      allValid,
      expectedResult
    };
  } catch (error) {
    console.error('Error testing prompt:', error);
    return {
      imagePath: path.basename(imagePath),
      error: error.message,
      allValid: false
    };
  }
}

/**
 * Run all tests for a given prompt
 */
async function runPromptTests(promptName, promptTemplate, testImages) {
  console.log('\n');
  console.log('█'.repeat(80));
  console.log(`TESTING PROMPT: ${promptName}`);
  console.log('█'.repeat(80));

  const results = [];

  for (const imageInfo of testImages) {
    const imagePath = typeof imageInfo === 'string' ? imageInfo : imageInfo.path;
    const expected = typeof imageInfo === 'string' ? null : imageInfo.expected;

    const result = await testPrompt(promptTemplate, imagePath, expected);
    results.push(result);

    // Add delay between tests to avoid overwhelming Ollama
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  // Summary
  console.log('\n');
  console.log('═'.repeat(80));
  console.log(`SUMMARY FOR: ${promptName}`);
  console.log('═'.repeat(80));

  const successCount = results.filter(r => r.allValid).length;
  const totalCount = results.length;
  const successRate = (successCount / totalCount * 100).toFixed(1);

  console.log(`Success Rate: ${successCount}/${totalCount} (${successRate}%)`);
  console.log(`Average Duration: ${(results.reduce((sum, r) => sum + (r.duration || 0), 0) / results.length).toFixed(0)}ms`);

  console.log('\nIndividual Results:');
  results.forEach((r, i) => {
    console.log(`  ${i + 1}. ${r.imagePath}: ${r.allValid ? '✓' : '✗'} ${r.error ? `(${r.error})` : ''}`);
  });

  return {
    promptName,
    results,
    successRate: parseFloat(successRate),
    averageDuration: results.reduce((sum, r) => sum + (r.duration || 0), 0) / results.length
  };
}

/**
 * Compare multiple prompts
 */
function comparePrompts(testResults) {
  console.log('\n');
  console.log('█'.repeat(80));
  console.log('COMPARISON SUMMARY');
  console.log('█'.repeat(80));
  console.log('\n');

  testResults.sort((a, b) => b.successRate - a.successRate);

  console.log('Prompt Performance Ranking:');
  testResults.forEach((result, index) => {
    console.log(`\n${index + 1}. ${result.promptName}`);
    console.log(`   Success Rate: ${result.successRate}%`);
    console.log(`   Avg Duration: ${result.averageDuration.toFixed(0)}ms`);
  });

  console.log('\n');
  console.log('Recommendation: Use', testResults[0].promptName);
}

// Main test runner
async function main() {
  console.log('Document Analysis Prompt Testing Harness');
  console.log(`Model: ${model}`);
  console.log(`Ollama Host: ${process.env.OLLAMA_HOST || 'http://localhost:11434'}`);

  // Load prompts
  const promptsDir = path.join(__dirname, 'prompts');
  const samplesDir = path.join(__dirname, 'samples');

  // Check for sample images
  let testImages = [];
  if (fs.existsSync(samplesDir)) {
    testImages = fs.readdirSync(samplesDir)
      .filter(f => /\.(jpg|jpeg|png|pdf)$/i.test(f))
      .map(f => path.join(samplesDir, f));
  }

  if (testImages.length === 0) {
    console.log('\n⚠ WARNING: No sample images found in test-prompts/samples/');
    console.log('Please add sample documents to test the prompts.');
    console.log('Supported formats: JPG, JPEG, PNG, PDF\n');

    // Check if there are images in uploads directory we can use
    const uploadsDir = path.join(__dirname, '..', 'uploads');
    if (fs.existsSync(uploadsDir)) {
      const uploadedImages = fs.readdirSync(uploadsDir)
        .filter(f => /\.(jpg|jpeg|png|pdf)$/i.test(f))
        .map(f => path.join(uploadsDir, f));

      if (uploadedImages.length > 0) {
        console.log(`Found ${uploadedImages.length} images in uploads directory. Using these for testing.\n`);
        testImages = uploadedImages.slice(0, 5); // Use up to 5 images
      } else {
        console.log('No images found in uploads directory either.');
        process.exit(1);
      }
    } else {
      process.exit(1);
    }
  }

  console.log(`Found ${testImages.length} test images\n`);

  // Load all prompt files
  const promptFiles = fs.readdirSync(promptsDir)
    .filter(f => f.endsWith('.txt'));

  if (promptFiles.length === 0) {
    console.log('No prompt files found. Please create prompt files in test-prompts/prompts/');
    process.exit(1);
  }

  const allResults = [];

  for (const promptFile of promptFiles) {
    const promptName = path.basename(promptFile, '.txt');
    const promptTemplate = fs.readFileSync(path.join(promptsDir, promptFile), 'utf-8');

    const result = await runPromptTests(promptName, promptTemplate, testImages);
    allResults.push(result);
  }

  // Compare results if multiple prompts were tested
  if (allResults.length > 1) {
    comparePrompts(allResults);
  }

  console.log('\n✓ Testing complete!\n');
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(console.error);
}

export { testPrompt, runPromptTests, comparePrompts };

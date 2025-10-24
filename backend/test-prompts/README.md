# Document Analysis Prompt Testing Framework

This directory contains the testing framework for evaluating and optimizing LLM prompts used for document analysis.

## Purpose

To systematically test and compare different prompt designs to achieve:
- Reliable document type extraction (birth certificates, payslips, rental agreements)
- Accurate person name identification
- Consistent manipulation likelihood assessment
- Robust JSON response formatting
- Proper handling of edge cases

## Directory Structure

```
test-prompts/
├── README.md           # This file
├── testHarness.js      # Main test runner script
├── prompts/            # Prompt variant files
│   ├── baseline-current.txt            # Current production prompt
│   ├── variant-a-chain-of-thought.txt  # Chain-of-thought reasoning approach
│   ├── variant-b-structured-checklist.txt # Checklist-based approach
│   └── variant-c-role-based.txt        # Expert role-playing approach
└── samples/            # Test document images
    └── (place test images here)
```

## Prompt Variants

### Baseline (Current)
The existing prompt from production - simple and direct.

### Variant A: Chain-of-Thought
Uses explicit step-by-step reasoning to guide the model through:
1. Document type identification
2. Person identification
3. Manipulation assessment
4. Confidence evaluation
5. Synthesis into JSON

**Hypothesis**: Structured reasoning will improve consistency and accuracy.

### Variant B: Structured Checklist
Presents analysis as a detailed checklist with specific items to verify.
Includes scoring guide based on number of issues detected.

**Hypothesis**: Concrete checklist items will improve reliability and reduce false positives/negatives.

### Variant C: Role-Based Expert
Positions the model as a forensic document examiner with specific expertise.
Leverages role-playing to activate relevant knowledge and professional standards.

**Hypothesis**: Expert persona will improve manipulation detection and provide more nuanced analysis.

## Running Tests

### Prerequisites

1. **Ollama must be running** with the llava:13b model installed
   ```bash
   ollama pull llava:13b
   ollama list  # verify model is available
   ```

2. **Environment variables** (optional, defaults to localhost)
   ```bash
   export OLLAMA_HOST=http://localhost:11434
   export OLLAMA_MODEL=llava:13b
   ```

3. **Sample images**: Place test documents in the `samples/` directory
   - Supported formats: JPG, JPEG, PNG, PDF
   - Recommended: 2-3 samples of each document type
   - If no samples provided, the test will attempt to use images from `backend/uploads/`

### Running the Tests

From the `backend` directory:

```bash
cd backend
node test-prompts/testHarness.js
```

The test harness will:
1. Load all prompt files from `prompts/` directory
2. Test each prompt against all sample images
3. Measure success rate, parsing consistency, and processing time
4. Display detailed results for each test
5. Provide a comparison summary and recommendation

### Output

For each test, you'll see:
- Raw LLM response
- Parsed JSON (if successful)
- Processing time
- Validation results (checks for required fields)
- Pass/Fail status

Summary includes:
- Success rate per prompt
- Average processing time
- Performance ranking
- Recommendation for best prompt

## Evaluation Criteria

Each test validates:

1. **JSON Parsing**: Can the response be parsed as valid JSON?
2. **Required Fields**: Are all expected fields present?
   - `documentType`
   - `personName`
   - `manipulationScore`
   - `confidence`
   - `notes`
3. **Data Types**: Are values the correct type (e.g., score is a number)?
4. **Valid Ranges**: Is manipulationScore between 0-100?

## Adding New Prompts

To test a new prompt variant:

1. Create a new `.txt` file in `prompts/` directory
2. Write your prompt (the file should contain only the prompt text)
3. Run the test harness - it will automatically detect and test the new prompt

## Results Interpretation

**Success Rate**: Most important metric - percentage of tests that produced valid, complete responses.

**Processing Time**: Consider this alongside success rate. A slightly slower prompt that's more accurate may be preferable.

**Edge Case Handling**: Manually review individual results to see how well each prompt handles:
- Unclear images
- Multiple persons
- Unusual document types
- Poor quality scans

## Best Practices

1. **Test with diverse samples**: Include various document types, quality levels, and edge cases
2. **Iterate**: Based on results, refine prompts and retest
3. **Document findings**: Note which prompt works best for which document types
4. **Consider trade-offs**: Balance accuracy, speed, and consistency

## Next Steps

After identifying the best-performing prompt:

1. Update `backend/src/services/ollamaService.js` with the optimized prompt
2. Document the rationale for the chosen prompt
3. Consider adding configuration to switch prompts based on document type
4. Archive test results for future reference

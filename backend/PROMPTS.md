# Document Analysis Prompt Engineering

This document explains the prompt design for the Ollama vision model used in document analysis.

## Overview

The document analysis system uses a local LLM (llava:13b via Ollama) to extract information from uploaded documents. The quality of results depends heavily on prompt engineering.

## Prompt Testing Methodology

We conducted systematic testing of multiple prompt variants to optimize accuracy and consistency. See `backend/test-prompts/README.md` for complete testing methodology.

### Test Results Summary

Four prompt variants were tested against 5 diverse document samples:

| Prompt Variant | Success Rate | Avg Duration | Notes |
|----------------|--------------|--------------|-------|
| **Chain-of-Thought** | **100%** | 16.5s | ✓ Best performance |
| Baseline (Original) | 80% | 6.5s | Fast but less reliable |
| Structured Checklist | 60% | 31.9s | Too complex, inconsistent |
| Role-Based Expert | 60% | 12.9s | Inconsistent JSON format |

**Winner: Chain-of-Thought Prompt** - Achieved 100% success rate with perfect JSON parsing consistency.

## Selected Prompt: Chain-of-Thought Reasoning

### Design Rationale

The chain-of-thought approach structures the analysis as a sequential process with explicit steps:

1. **Document Type Identification** - Provides specific indicators to look for
2. **Person Identification** - Guides where to look based on document type
3. **Manipulation Assessment** - Breaks down into visual artifacts, logical inconsistencies, and authenticity markers
4. **Confidence Assessment** - Evaluates image quality
5. **Synthesis** - Compiles findings into structured JSON

### Why This Works

1. **Explicit Reasoning Steps**: Guides the model through a structured thought process
2. **Context-Specific Guidance**: Provides document-type-specific instructions
3. **Edge Case Handling**: Explicitly addresses common edge cases (multiple names, unclear text)
4. **Detailed Scoring Guide**: Provides clear ranges for manipulation scores
5. **Consistent Structure**: Enforces strict JSON output format

### Key Features

#### Document Type Detection
- Specific indicators for birth certificates, payslips, and rental agreements
- Fallback to "other" with description for unknown types
- Visual element guidance (seals, logos, layouts)

#### Person Name Extraction
- Document-type-specific lookup locations
- Explicit edge case handling (unclear names, multiple persons)
- Consistent messaging format for special cases

#### Manipulation Detection
Comprehensive checklist organized into categories:

**Visual Artifacts:**
- Font consistency
- Text alignment
- Color variations
- Pixelation patterns
- Copy-paste indicators

**Logical Inconsistencies:**
- Date validation
- Internal contradictions
- Format anomalies

**Authenticity Markers:**
- Security features
- Official stamps/seals
- Quality consistency

**Scoring Scale:**
- 0-20: Highly authentic
- 21-40: Appears authentic with minor issues
- 41-60: Suspicious elements
- 61-80: Multiple manipulation indicators
- 81-100: Strong evidence of manipulation

#### Response Structure

The prompt includes an extended JSON structure with reasoning fields:

```json
{
  "documentType": "birth certificate|payslip|rental agreement|other",
  "personName": "full name or appropriate edge case message",
  "manipulationScore": 0-100,
  "confidence": "high|medium|low",
  "reasoning": {
    "documentTypeEvidence": "identification rationale",
    "manipulationEvidence": "specific signs observed",
    "edgeCases": "special considerations"
  },
  "notes": "concise summary"
}
```

The `reasoning` field helps with debugging and provides transparency into the model's analysis process.

## Implementation

The optimized prompt is implemented in `backend/src/services/ollamaService.js`:

```javascript
const prompt = `You are a document analysis expert...`
```

## Performance Characteristics

### Strengths
- **High Reliability**: 100% JSON parsing success in testing
- **Edge Case Handling**: Properly handles unclear images, multiple persons
- **Detailed Analysis**: Provides reasoning for decisions
- **Consistent Format**: Reliably produces parseable structured output

### Trade-offs
- **Processing Time**: ~16-17 seconds average (2.5x slower than baseline)
- **Token Usage**: Longer prompt increases token consumption
- **Response Length**: Produces more detailed responses

### When to Consider Alternatives

The current prompt is optimized for accuracy over speed. Consider adjusting if:

- **Speed is critical**: The baseline prompt is faster (6.5s) but less reliable (80%)
- **Different document types**: Add new document type indicators to STEP 1
- **Different use cases**: Adjust manipulation detection criteria based on specific needs

## Testing Your Changes

If you modify the prompt:

1. Update the prompt file in `backend/test-prompts/prompts/`
2. Run the test harness: `node backend/test-prompts/testHarness.js`
3. Review success rate and consistency
4. Compare against baseline results
5. Update this documentation with findings

## Known Limitations

### Document Types
Currently optimized for:
- Birth certificates
- Payslips
- Rental agreements

Other document types fall into "other" category. Add specific guidance for new types as needed.

### Edge Cases
Handles well:
- Unclear/blurry images
- Multiple persons in document
- Partial visibility
- Poor quality scans

May struggle with:
- Heavily redacted documents
- Unusual document formats
- Non-English documents (depends on Ollama model training)
- Extremely low resolution images

### Manipulation Detection
The manipulation scoring is probabilistic and based on visual/logical analysis. It should be used as a screening tool, not definitive proof of manipulation. False positives can occur with:
- Low quality legitimate scans
- Older documents with natural degradation
- Documents from unusual templates

## Future Enhancements

Potential improvements to consider:

1. **Few-Shot Learning**: Add example documents and expected responses
2. **Document-Specific Prompts**: Use different prompts for different document types
3. **Multi-Pass Analysis**: Run multiple analyses and aggregate results
4. **Confidence Thresholding**: Automatic retry with adjusted prompt if confidence is low
5. **Language Detection**: Adapt prompt based on detected document language
6. **Model Selection**: Evaluate newer vision models as they become available

## References

- Test methodology: `backend/test-prompts/README.md`
- Test harness code: `backend/test-prompts/testHarness.js`
- Prompt variants: `backend/test-prompts/prompts/`
- Implementation: `backend/src/services/ollamaService.js`

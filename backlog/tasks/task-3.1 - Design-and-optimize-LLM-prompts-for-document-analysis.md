---
id: task-3.1
title: Design and optimize LLM prompts for document analysis
status: In Progress
assignee: []
created_date: '2025-10-24 20:05'
updated_date: '2025-10-24 21:01'
labels: []
dependencies: []
parent_task_id: task-3
priority: high
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Engineer effective prompts for the Ollama vision model to accurately extract document type, person identification, and manipulation likelihood. Includes iterative testing and refinement to achieve reliable structured responses across different document types.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Prompt reliably extracts document type from birth certificates, payslips, and rental agreements
- [ ] #2 Prompt accurately identifies person names from various document formats
- [ ] #3 Prompt provides manipulation likelihood assessment with reasoning
- [ ] #4 Response format is structured (JSON) and consistently parseable
- [ ] #5 Prompt handles edge cases (unclear documents, multiple people, partial visibility)
- [ ] #6 Prompt performance is tested with sample documents of each type
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
## Implementation Plan

### 1. Create test framework for prompt evaluation
- Create `backend/test-prompts/` directory structure
- Set up test harness script to test different prompts
- Prepare sample document collection

### 2. Design enhanced prompts
- Add detailed instructions for document type classification
- Enhance person name extraction with edge case handling
- Improve manipulation detection with specific artifact guidance
- Add structured reasoning requirements
- Include few-shot examples

### 3. Create prompt variants for testing
- Variant A: Chain-of-thought reasoning approach
- Variant B: Structured checklist approach
- Variant C: Role-based instruction approach

### 4. Implement iterative testing and refinement
- Test each variant against samples
- Measure JSON parsing consistency
- Evaluate accuracy metrics
- Document findings

### 5. Update ollamaService.js
- Replace basic prompt with optimized version
- Add prompt configuration support
- Enhance error handling

### 6. Create documentation
- Document prompt design rationale
- Include successful extraction examples
- Note known limitations
<!-- SECTION:PLAN:END -->

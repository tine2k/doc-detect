---
id: task-8
title: 'use vllm instead of ollama, use model LeoLM/leo-hessianai-13b'
status: To Do
assignee: []
created_date: '2025-10-24 21:35'
updated_date: '2025-10-24 21:36'
labels: []
dependencies: []
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Migrate the backend from Ollama to vLLM for LLM inference and switch to using the LeoLM/leo-hessianai-13b model. vLLM provides better performance and throughput for model inference compared to Ollama.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 vLLM server is running and accessible from the backend
- [ ] #2 Backend successfully connects to vLLM API instead of Ollama
- [ ] #3 LeoLM/leo-hessianai-13b model is loaded and used for document analysis
- [ ] #4 All existing document analysis functionality works with the new setup
- [ ] #5 Environment variables are updated to configure vLLM endpoint and model
- [ ] #6 Documentation is updated to reflect vLLM setup instead of Ollama
- [ ] #7 Existing prompts work correctly with the new model or are adapted as needed
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
## Implementation Plan

### 1. Research and Setup vLLM
- Research vLLM installation and setup requirements
- Verify LeoLM/leo-hessianai-13b model compatibility with vLLM
- Determine vLLM API endpoint structure and authentication requirements
- Identify the OpenAI-compatible API format that vLLM provides

### 2. Install and Configure vLLM Server
- Install vLLM (likely via pip)
- Download/setup LeoLM/leo-hessianai-13b model
- Configure vLLM to serve the model with OpenAI-compatible API
- Test basic vLLM server functionality
- Document the vLLM startup command and configuration

### 3. Update Backend Code
- Replace 'ollama' npm package dependency with appropriate HTTP client
- Update `ollamaService.js` (rename to `llmService.js` or `vllmService.js`)
- Adapt the API call structure to vLLM's OpenAI-compatible format
- Update image encoding/sending if format differs from Ollama
- Handle response parsing for vLLM's response structure

### 4. Update Configuration
- Update `.env.example` with vLLM configuration variables:
  - VLLM_HOST (e.g., http://localhost:8000)
  - VLLM_MODEL (LeoLM/leo-hessianai-13b)
- Remove/replace OLLAMA_* environment variables
- Update backend configuration to use new variables

### 5. Test Prompt Compatibility
- Test existing chain-of-thought prompt with LeoLM model
- Verify JSON response parsing still works
- Check if LeoLM handles vision/image analysis (may need multimodal variant)
- Adjust prompt if needed for the new model's capabilities
- Run test harness if available to verify performance

### 6. Update Documentation
- Update PRD.md to reflect vLLM instead of Ollama
- Update PROMPTS.md with vLLM-specific information
- Update README.md setup instructions
- Document vLLM installation and startup process
- Update any task references to Ollama

### 7. Verify End-to-End Functionality
- Test document upload through the full stack
- Verify analysis results are correctly returned
- Check error handling with vLLM
- Validate performance meets requirements (<30s per document)

### Potential Challenges
- **Vision capability**: Verify LeoLM/leo-hessianai-13b supports image/vision tasks (it's primarily a text model - may need a vision variant)
- **API differences**: vLLM's OpenAI-compatible API may have different image handling than Ollama
- **Model availability**: Ensure the model is available in a vLLM-compatible format
- **Response format**: May need to adjust prompt or parsing logic for different response structures
<!-- SECTION:PLAN:END -->

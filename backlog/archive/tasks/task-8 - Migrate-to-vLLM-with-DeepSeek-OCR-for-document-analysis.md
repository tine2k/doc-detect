---
id: task-8
title: Migrate to vLLM with DeepSeek-OCR for document analysis
status: To Do
assignee: []
created_date: '2025-10-24 21:35'
updated_date: '2025-10-24 21:42'
labels: []
dependencies: []
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Migrate the backend from Ollama to vLLM for LLM inference and switch to using DeepSeek-OCR (deepseek-ai/DeepSeek-OCR). DeepSeek-OCR is a 3B vision-language model specifically designed for OCR and document analysis, making it ideal for our document detection use case. vLLM provides better performance and throughput for model inference compared to Ollama.

**Why DeepSeek-OCR?**
- Purpose-built for document OCR and analysis (vs generic vision models)
- Officially supported in vLLM with excellent performance (~2500 tokens/s on A100)
- 3B parameters with MoE architecture (570M activated)
- Excels at parsing documents, tables, forms, and structured output
- Supports multiple resolution modes (512x512 to 1280x1280)
- Open-source and actively maintained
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

### 1. Install and Configure vLLM with DeepSeek-OCR
- Install vLLM nightly build: `uv pip install -U vllm --pre --extra-index-url https://wheels.vllm.ai/nightly`
- Test vLLM installation
- Initialize DeepSeek-OCR model with vLLM
- Configure with NGramPerReqLogitsProcessor for optimal OCR quality
- Document startup command and configuration
- Test basic OCR functionality with sample documents

### 2. Update Backend Dependencies
- Remove `ollama` npm package from package.json
- Add axios or native fetch for HTTP requests to vLLM API
- Update package.json and run `npm install`

### 3. Refactor Backend Service
- Rename `ollamaService.js` to `vllmService.js` (or `llmService.js`)
- Update service to use vLLM's OpenAI-compatible API format
- Configure for DeepSeek-OCR model endpoints
- Implement image encoding compatible with vLLM's multimodal format
- Add NGramPerReqLogitsProcessor configuration in API calls
- Update error handling for vLLM-specific errors
- Set appropriate sampling parameters (temperature=0.0, max_tokens=8192)

### 4. Adapt Prompts for DeepSeek-OCR
- Test existing chain-of-thought prompt with DeepSeek-OCR
- Adapt prompt format to DeepSeek-OCR's preferred plain prompt style
- Optimize prompt for document analysis task (type detection, person extraction, manipulation detection)
- Consider using structured output requests for JSON responses
- Test with existing document samples
- Update PROMPTS.md with new prompt engineering guidance

### 5. Update Configuration Files
- Update `.env.example`:
  - Replace OLLAMA_HOST with VLLM_HOST (e.g., http://localhost:8000)
  - Replace OLLAMA_MODEL with VLLM_MODEL (deepseek-ai/DeepSeek-OCR)
  - Add any additional vLLM configuration parameters
- Update local .env file
- Update backend configuration loading

### 6. Update Route Handlers
- Review `documentRoutes.js` for any Ollama-specific logic
- Update to use new vLLM service
- Ensure error handling covers vLLM scenarios

### 7. Test End-to-End Functionality
- Test document upload with various document types:
  - Birth certificates
  - Payslips
  - Rental agreements
- Verify accurate extraction of:
  - Document type
  - Person name
  - Manipulation score
- Validate JSON response parsing
- Check error handling (invalid files, network errors)
- Measure performance (should still be <30s per document)

### 8. Update Documentation
- Update PRD.md: Replace Ollama references with vLLM + DeepSeek-OCR
- Update PROMPTS.md: Document DeepSeek-OCR specific prompt engineering
- Update README.md: 
  - Installation instructions for vLLM
  - Model setup and configuration
  - Startup commands
- Add vLLM troubleshooting guide
- Update relevant task documentation

### 9. Run Existing Test Suite (if available)
- Run test harness from `backend/test-prompts/`
- Compare results with previous Ollama baseline
- Document any differences in accuracy or performance
- Update test documentation

## Key Advantages of DeepSeek-OCR

✅ **Purpose-built for document analysis** - Specifically designed for OCR and structured document parsing
✅ **Excellent vLLM support** - Official integration with optimized performance
✅ **Smaller & faster** - 3B parameters vs 13B, but specialized for our use case
✅ **Structured output** - Better at generating clean JSON and markdown
✅ **Multi-resolution support** - Can adapt to different document image qualities
✅ **Active development** - Recently released (Oct 2025) with ongoing improvements

## Technical Notes

**vLLM API Format:**
- Uses OpenAI-compatible API endpoints
- Supports multimodal inputs (text + images)
- Default endpoint: `http://localhost:8000/v1/completions` or `/v1/chat/completions`

**DeepSeek-OCR Specifics:**
- Use plain prompts (not instruction format) for best results
- Include NGramPerReqLogitsProcessor in configuration
- Disable prefix caching for OCR tasks
- Optimal settings: temperature=0.0, max_tokens=8192
- Standard prompt format: `"<image>\nFree OCR."` (adapt for our structured analysis needs)

**Resolution Modes:**
- Tiny: 64 tokens @ 512x512px
- Small: 100 tokens @ 640x640px  
- Base: 256 tokens @ 1024x1024px (recommended starting point)
- Large: 400 tokens @ 1280x1280px

## Potential Challenges

⚠️ **Prompt adaptation** - May need to adjust our chain-of-thought prompt for DeepSeek-OCR's style
⚠️ **API differences** - vLLM API format differs from Ollama's chat interface
⚠️ **Model size** - Ensure sufficient GPU memory (3B model + image processing)
⚠️ **JSON parsing** - Verify DeepSeek-OCR consistently produces valid JSON for our schema
⚠️ **Installation** - Requires nightly build until vLLM v0.11.1 release
<!-- SECTION:PLAN:END -->

---
id: task-9
title: Migrate to LayoutLM Document QA for document analysis
status: Done
assignee: []
created_date: '2025-10-24 22:00'
updated_date: '2025-10-24 22:10'
labels: []
dependencies: []
priority: high
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Replace Ollama with LayoutLM Document QA (impira/layoutlm-document-qa) for document analysis. LayoutLM is a multi-modal transformer model specifically designed for document understanding that works on Apple Silicon with MPS support.

**Why LayoutLM Document QA?**
- ✅ Works natively on Apple M4 Pro with Metal Performance Shaders (MPS)
- ✅ Purpose-built for document question answering
- ✅ Small and fast (0.1B parameters vs 13B llava)
- ✅ Fine-tuned on SQuAD2.0 and DocVQA datasets
- ✅ No NVIDIA GPU required
- ✅ 33k+ monthly downloads, proven in production

**Architecture:**
Create a Python microservice (Flask/FastAPI) that wraps LayoutLM, then update Node.js backend to call this service via HTTP.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Python microservice with LayoutLM is running and accessible
- [x] #2 Backend successfully connects to LayoutLM microservice instead of Ollama
- [x] #3 LayoutLM correctly identifies document types (birth certificate, payslip, rental agreement)
- [x] #4 Person names are accurately extracted from documents
- [x] #5 Manipulation detection provides reasonable confidence scores
- [x] #6 All existing document analysis functionality works
- [x] #7 Environment variables and documentation are updated
- [x] #8 Performance meets requirements (<30s per document)
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Successfully migrated from Ollama to LayoutLM Document QA. All services are running and tested end-to-end with sample documents. The LayoutLM service uses Apple Silicon MPS acceleration and provides accurate document analysis via question-answering approach.

Commit: 8331b7b - [task-9] Migrate from Ollama to LayoutLM Document QA for document analysis
<!-- SECTION:NOTES:END -->

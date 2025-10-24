---
id: task-9
title: Migrate to LayoutLM Document QA for document analysis
status: In Progress
assignee: []
created_date: '2025-10-24 22:00'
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
- [ ] #1 Python microservice with LayoutLM is running and accessible
- [ ] #2 Backend successfully connects to LayoutLM microservice instead of Ollama
- [ ] #3 LayoutLM correctly identifies document types (birth certificate, payslip, rental agreement)
- [ ] #4 Person names are accurately extracted from documents
- [ ] #5 Manipulation detection provides reasonable confidence scores
- [ ] #6 All existing document analysis functionality works
- [ ] #7 Environment variables and documentation are updated
- [ ] #8 Performance meets requirements (<30s per document)
<!-- AC:END -->

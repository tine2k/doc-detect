---
id: task-3
title: Build backend API with Ollama integration
status: To Do
assignee: []
created_date: '2025-10-24 19:58'
updated_date: '2025-10-24 19:58'
labels: []
dependencies:
  - task-2
priority: high
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Create the Node.js backend server that handles document uploads, communicates with the local Ollama LLM for document analysis, and returns structured results about document type, person identification, and manipulation detection.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 API endpoint accepts document image uploads
- [ ] #2 Backend connects to local Ollama instance
- [ ] #3 LLM prompt extracts document type, person name, and manipulation likelihood
- [ ] #4 API returns structured JSON response with analysis results
- [ ] #5 Error handling for missing Ollama service or failed analysis
- [ ] #6 Support for common image formats (JPEG, PNG, PDF)
<!-- AC:END -->

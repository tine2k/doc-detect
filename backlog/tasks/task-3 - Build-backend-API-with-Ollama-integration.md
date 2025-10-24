---
id: task-3
title: Build backend API with Ollama integration
status: Done
assignee: []
created_date: '2025-10-24 19:58'
updated_date: '2025-10-24 20:46'
labels: []
dependencies:
  - task-2
priority: high
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Create the Node.js backend server that handles document uploads, communicates with the local Ollama LLM (using llava:13b model) for document analysis, and returns structured results about document type, person identification, and manipulation detection.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 API endpoint accepts document image uploads
- [x] #2 Backend connects to local Ollama instance using llava:13b model
- [x] #3 LLM prompt extracts document type, person name, and manipulation likelihood
- [x] #4 API returns structured JSON response with analysis results
- [x] #5 Error handling for missing Ollama service or failed analysis
- [x] #6 Support for common image formats (JPEG, PNG, PDF)
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
## Model Configuration

Use the **llava:13b** model from Ollama for vision-based document analysis.

## Implementation Details

- Configure Ollama client to use llava:13b model
- This model provides vision capabilities needed for document image analysis
- Ensure llava:13b is pulled locally before starting the backend

## Ollama Setup Command

```bash
ollama pull llava:13b
```
<!-- SECTION:NOTES:END -->

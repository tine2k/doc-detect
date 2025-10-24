---
id: task-3.1
title: Design and optimize LLM prompts for document analysis
status: In Progress
assignee: []
created_date: '2025-10-24 20:05'
updated_date: '2025-10-24 20:59'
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

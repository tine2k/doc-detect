---
id: task-7
title: |
  show the uploaded document inline in the web frontend'
status: To Do
assignee: []
created_date: '2025-10-24 20:49'
updated_date: '2025-10-24 20:50'
labels: []
dependencies: []
priority: high
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Add inline document preview functionality to display uploaded documents (images and PDFs) directly in the web frontend alongside the analysis results. Currently, users can upload documents and see analysis results, but cannot view the uploaded document itself in the interface.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Users can see the uploaded document displayed inline in the web interface after upload
- [ ] #2 Images (PNG, JPG, JPEG) are displayed clearly using native img rendering
- [ ] #3 PDF documents are displayed with a proper PDF viewer that allows scrolling through pages
- [ ] #4 Document preview appears alongside analysis results in a responsive layout (side-by-side on desktop, stacked on mobile)
- [ ] #5 Preview includes basic controls: zoom for images, page navigation for PDFs
- [ ] #6 Error handling: graceful fallback if document cannot be displayed
- [ ] #7 Security: backend validates file paths to prevent unauthorized access
- [ ] #8 Performance: large documents load efficiently without blocking the UI
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
## Implementation Plan

### Phase 1: Backend - Add File Serving Endpoint
1. **Create new GET endpoint** `/api/documents/:filename` to serve uploaded files
   - Add route in [documentRoutes.js](backend/src/routes/documentRoutes.js)
   - Implement file retrieval with proper error handling
   - Set correct Content-Type headers for images vs PDFs
   - Add security: validate filename to prevent path traversal attacks

2. **Update upload endpoint response** to include file reference
   - Modify [documentRoutes.js:28-83](backend/src/routes/documentRoutes.js#L28-L83) response
   - Add `fileUrl` or `filePath` to the response JSON
   - Include file MIME type for frontend preview handling

### Phase 2: Frontend - Add Document Preview Component
3. **Create new DocumentPreview component**
   - Location: `frontend/src/components/DocumentPreview.jsx`
   - Handle different file types:
     - **Images** (PNG, JPG): Use `<img>` with src pointing to backend URL
     - **PDFs**: Use PDF viewer library (recommend `react-pdf` or `pdfjs-dist`)
   - Add loading states and error handling
   - Make responsive with Tailwind CSS

4. **Install PDF viewer library** (if using react-pdf)
   - Run: `npm install react-pdf`
   - Configure PDF.js worker

### Phase 3: Frontend - Integrate Preview into Results Display
5. **Update ResultsDisplay component** [ResultsDisplay.jsx](frontend/src/components/ResultsDisplay.jsx)
   - Add DocumentPreview component to the layout
   - Implement side-by-side layout: document on left, results on right
   - Use Tailwind grid: `grid grid-cols-1 lg:grid-cols-2 gap-6`
   - Make mobile-responsive (stack vertically on small screens)

6. **Update state management in App.jsx**
   - Modify `analysisResult` state to include file URL/path
   - Pass file information to ResultsDisplay component

### Phase 4: Polish & Testing
7. **Add preview controls**
   - Zoom in/out for images
   - Page navigation for multi-page PDFs
   - Download button

8. **Test all file types**
   - Upload and preview PNG images
   - Upload and preview JPG images
   - Upload and preview PDF documents
   - Test error cases (file not found, unsupported types)

9. **Responsive design verification**
   - Test on mobile (stacked layout)
   - Test on tablet (may stack or side-by-side)
   - Test on desktop (side-by-side layout)
<!-- SECTION:PLAN:END -->

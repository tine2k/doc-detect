### Requirements

The goal is to build a web application that user can use to upload a file. This file can contain a document of a person (like birth certificate, payslip or a rental agreement) The sofware should identfy the person the document is for, what the document is and how likely the document was manipulated. After the upload, the web application should process the image with a local LLM and try to find the information about the document. After it has done that, it should present the results to the user

### Goal

The goal of this application is to support a reviewer of these documents to go through many documents quickly and find those that were manipulated or are of a wrong type. 

### Technology requirements

The front end should be a React application based on tailwind.css. The backend should be Node.js application that connects to a Python microservice running LayoutLM Document QA model for document analysis. The LayoutLM service runs locally using PyTorch with Apple Silicon MPS support.

### Key Features

#### Document Upload
- User-friendly drag-and-drop interface
- Support for common image formats (PNG, JPG, PDF)
- File size validation and error handling
- Visual feedback during upload process

#### Document Analysis
- **Document Type Detection**: Automatically classify documents into categories:
  - Birth certificates
  - Payslips
  - Rental agreements
  - Other document types (extensible)
- **Person Identification**: Extract and display the name of the person the document belongs to
- **Manipulation Detection**: Provide a confidence score indicating likelihood of document tampering or manipulation
- **Processing Status**: Real-time feedback on analysis progress

#### Results Display
- Clear presentation of analysis results
- Confidence scores with visual indicators
- Extracted information summary
- Ability to review multiple documents in sequence

### User Flow

1. User accesses the web application
2. User uploads a document image via drag-and-drop or file selection
3. Application sends the document to the backend for processing
4. Backend forwards the image to Ollama LLM for analysis
5. LLM analyzes the document and returns:
   - Document type
   - Person's name
   - Manipulation likelihood score
6. Results are displayed to the user in an easy-to-understand format
7. User can upload another document or review results

### Technical Architecture

#### Frontend (React + Tailwind CSS)
- Component-based UI architecture
- Responsive design for various screen sizes
- State management for upload and results
- API integration with backend

#### Backend (Node.js)
- REST API endpoints for document upload and processing
- Integration with Ollama API
- File handling and validation
- Error handling and logging

#### LLM Integration (LayoutLM via Python Microservice)
- LayoutLM Document QA model (impira/layoutlm-document-qa)
- FastAPI microservice wrapper
- Question-answering approach for document analysis
- Optimized for Apple Silicon with MPS
- Structured response parsing

### Success Metrics

- Document processing time < 30 seconds per document
- Accurate document type classification (target: >90%)
- Clear and actionable manipulation likelihood scores
- Intuitive user interface requiring minimal training

### Out of Scope (V1)

- User authentication and authorization
- Document storage and history
- Batch processing of multiple documents
- Mobile application
- Document editing or modification features
- Integration with external document management systems

### Future Considerations

- Database for storing analysis results
- User accounts and document history
- Batch upload and processing
- Advanced manipulation detection algorithms
- Support for additional document types
- API for integration with other systems

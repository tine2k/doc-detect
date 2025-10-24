# LayoutLM Document Analysis Microservice

This microservice provides document analysis capabilities using the LayoutLM Document QA model.

## Features

- Document type detection (birth certificates, payslips, rental agreements)
- Person name extraction
- Basic manipulation assessment
- Optimized for Apple Silicon (M4 Pro) with MPS support

## Installation

1. Install Python dependencies:

```bash
pip3 install -r requirements.txt
```

2. Install Tesseract OCR (required by LayoutLM):

```bash
# macOS
brew install tesseract

# Ubuntu/Debian
sudo apt-get install tesseract-ocr

# Windows
# Download from https://github.com/UB-Mannheim/tesseract/wiki
```

## Running the Service

Start the FastAPI server:

```bash
python3 app.py
```

Or with uvicorn directly:

```bash
uvicorn app:app --host 0.0.0.0 --port 8001 --reload
```

The service will be available at `http://localhost:8001`

## API Endpoints

### Health Check

```
GET /
```

Returns service status and model information.

### Analyze Document

```
POST /analyze
```

Upload a document image for analysis.

**Request:**
- Content-Type: `multipart/form-data`
- Body: Form data with `file` field containing the image

**Response:**
```json
{
  "documentType": "birth certificate|payslip|rental agreement|other",
  "personName": "Full Name",
  "manipulationScore": 0-100,
  "confidence": "high|medium|low",
  "reasoning": {
    "documentTypeEvidence": "...",
    "manipulationEvidence": "...",
    "edgeCases": "..."
  },
  "notes": "Summary of findings"
}
```

## Model Information

- **Model:** impira/layoutlm-document-qa
- **Size:** 0.1B parameters
- **Task:** Document Question Answering
- **Training:** Fine-tuned on SQuAD2.0 and DocVQA datasets
- **License:** MIT

## Performance

- Runs on Apple M4 Pro with Metal Performance Shaders (MPS)
- Typical inference time: 2-5 seconds per document
- No NVIDIA GPU required

## Integration with Node.js Backend

The Node.js backend calls this service via HTTP:

```javascript
const formData = new FormData();
formData.append('file', imageBuffer, 'document.png');

const response = await fetch('http://localhost:8001/analyze', {
  method: 'POST',
  body: formData
});

const result = await response.json();
```

## Notes

- LayoutLM is primarily designed for document Q&A, not manipulation detection
- Manipulation scores are conservative and based on basic document structure
- For production use, consider adding additional computer vision checks for manipulation detection

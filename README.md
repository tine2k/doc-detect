# Document Detection & Manipulation Analysis

A full-stack web application for analyzing document images to identify document type, extract person information, and detect potential manipulation using LayoutLM Document QA model.

## Features

- **Document Upload**: Drag-and-drop interface for uploading document images (PNG, JPG, PDF)
- **Document Type Detection**: Automatically classifies documents (birth certificates, payslips, rental agreements, etc.)
- **Person Identification**: Extracts the name of the person the document belongs to
- **Manipulation Detection**: Provides confidence score indicating likelihood of document tampering
- **Real-time Processing**: Live feedback on analysis progress

## Technology Stack

### Frontend
- React with Vite
- Tailwind CSS for styling
- Modern, responsive UI

### Backend
- Node.js with Express
- Multer for file uploads
- Python FastAPI microservice for LayoutLM integration

### LLM
- LayoutLM Document QA (impira/layoutlm-document-qa)
- PyTorch with Apple Silicon MPS support
- Python microservice architecture

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v20.17.0 or higher)
- **npm** (v10.x or higher)
- **Python** (v3.12 or higher)
- **pip** (Python package manager)
- **Tesseract OCR** (required by LayoutLM)

### Installing Tesseract OCR

#### macOS
```bash
brew install tesseract
```

#### Ubuntu/Debian
```bash
sudo apt-get install tesseract-ocr
```

#### Windows
Download from [GitHub](https://github.com/UB-Mannheim/tesseract/wiki)

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd doc-detect
```

### 2. Install all dependencies

#### Install Node.js dependencies

```bash
# Install root dependencies (if any)
npm install

# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install
cd ..
```

#### Install Python dependencies for LayoutLM service

```bash
cd backend/layoutlm-service
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
cd ../..
```

### 3. Configure environment variables

Create a `.env` file in the backend directory:

```bash
cd backend
cp .env.example .env
```

Edit the `.env` file if needed:

```env
PORT=3000
LAYOUTLM_HOST=http://localhost:8001
```

## Running the Application

### Development Mode

You need to run three services:

```bash
# Terminal 1 - LayoutLM Microservice
cd backend/layoutlm-service
source venv/bin/activate  # On Windows: venv\Scripts\activate
python3 app.py

# Terminal 2 - Backend API
cd backend
npm run dev

# Terminal 3 - Frontend
cd frontend
npm run dev
```

The application will be available at:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **LayoutLM Service**: http://localhost:8001

### Production Build

Build the frontend:

```bash
npm run build:frontend
```

Start the backend in production:

```bash
npm run start:backend
```

## Project Structure

```
doc-detect/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── App.jsx          # Main App component
│   │   ├── index.css        # Tailwind CSS imports
│   │   └── main.jsx         # Application entry point
│   ├── public/              # Static assets
│   ├── index.html           # HTML template
│   ├── package.json         # Frontend dependencies
│   ├── tailwind.config.js   # Tailwind configuration
│   └── vite.config.js       # Vite configuration
│
├── backend/                  # Node.js backend application
│   ├── src/
│   │   ├── routes/          # API route handlers
│   │   │   └── documentRoutes.js
│   │   ├── services/        # Business logic
│   │   │   └── ollamaService.js
│   │   └── index.js         # Server entry point
│   ├── uploads/             # Uploaded documents (gitignored)
│   ├── .env.example         # Environment variables template
│   ├── .gitignore           # Backend gitignore
│   └── package.json         # Backend dependencies
│
├── backlog/                 # Project management tasks
├── package.json             # Root package.json with scripts
├── README.md               # This file
└── prd.md                  # Product requirements document
```

## API Endpoints

### Health Check
```
GET /health
```
Returns the API status.

### Analyze Document
```
POST /api/documents/analyze
```
Upload and analyze a document image.

**Request:**
- Method: POST
- Content-Type: multipart/form-data
- Body: `document` (file)

**Response:**
```json
{
  "success": true,
  "data": {
    "documentType": "payslip",
    "personName": "John Doe",
    "manipulationScore": 15,
    "confidence": "high",
    "notes": "Document appears authentic with no visible signs of manipulation"
  },
  "filename": "document.jpg"
}
```

## Usage

1. Start the application using `npm run dev`
2. Open your browser to http://localhost:5173
3. Upload a document image via drag-and-drop or file selection
4. Wait for the analysis to complete
5. Review the results:
   - Document type classification
   - Person's name extraction
   - Manipulation likelihood score

## Troubleshooting

### Ollama not responding
- Ensure Ollama is running: `ollama list`
- Check the Ollama host in `.env` matches your setup
- Verify the model is downloaded: `ollama pull llava`

### File upload errors
- Check file size is under 10MB
- Ensure file format is PNG, JPG, JPEG, or PDF
- Verify the `backend/uploads/` directory exists

### Port conflicts
- Frontend default port: 5173 (configurable in vite.config.js)
- Backend default port: 3000 (configurable in .env)

## Development

### Frontend Development
- The frontend uses Vite for fast HMR (Hot Module Replacement)
- Tailwind CSS is configured for utility-first styling
- Component files are in `frontend/src/components/`

### Backend Development
- The backend uses nodemon for auto-reloading
- Add new routes in `backend/src/routes/`
- Business logic goes in `backend/src/services/`

## Future Enhancements

- User authentication and authorization
- Document storage and history
- Batch processing of multiple documents
- Mobile application support
- Advanced manipulation detection algorithms
- Support for additional document types

## License

ISC

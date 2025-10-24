# Document Detection & Manipulation Analysis

A full-stack web application for analyzing document images to identify document type, extract person information, and detect potential manipulation using local LLM processing via Ollama.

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
- Ollama integration for LLM processing

### LLM
- Local Ollama installation
- Vision model (LLaVA recommended)

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v20.17.0 or higher)
- **npm** (v10.x or higher)
- **Ollama** (installed and running locally)

### Installing Ollama

1. Visit [https://ollama.ai](https://ollama.ai) and download Ollama for your operating system
2. Install Ollama
3. Pull a vision model (recommended: LLaVA):
   ```bash
   ollama pull llava
   ```
4. Verify Ollama is running:
   ```bash
   ollama list
   ```

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd doc-detect
```

### 2. Install all dependencies

Install dependencies for both frontend and backend:

```bash
npm run install:all
```

Or install manually:

```bash
# Install root dependencies (if any)
npm install

# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install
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
OLLAMA_HOST=http://localhost:11434
OLLAMA_MODEL=llava
```

## Running the Application

### Development Mode

Run both frontend and backend concurrently:

```bash
npm run dev
```

Or run them separately:

```bash
# Terminal 1 - Backend
npm run dev:backend

# Terminal 2 - Frontend
npm run dev:frontend
```

The application will be available at:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000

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

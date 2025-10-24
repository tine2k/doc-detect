import { useState } from 'react'
import DocumentUpload from './components/DocumentUpload'
import ResultsDisplay from './components/ResultsDisplay'

function App() {
  const [analysisResult, setAnalysisResult] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [error, setError] = useState(null)

  const handleAnalysisComplete = (result) => {
    setAnalysisResult(result)
    setIsAnalyzing(false)
    setError(null)
  }

  const handleAnalysisStart = () => {
    setIsAnalyzing(true)
    setError(null)
  }

  const handleError = (errorMessage) => {
    setError(errorMessage)
    setIsAnalyzing(false)
  }

  const handleNewUpload = () => {
    setAnalysisResult(null)
    setError(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Document Detection System
          </h1>
          <p className="text-gray-600">
            Upload documents for automated type detection, person identification, and manipulation analysis
          </p>
        </header>

        <div className="max-w-4xl mx-auto">
          {error && (
            <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
              <p className="font-semibold">Error</p>
              <p>{error}</p>
            </div>
          )}

          {!analysisResult ? (
            <DocumentUpload
              onAnalysisComplete={handleAnalysisComplete}
              onAnalysisStart={handleAnalysisStart}
              onError={handleError}
              isAnalyzing={isAnalyzing}
            />
          ) : (
            <ResultsDisplay
              result={analysisResult}
              onNewUpload={handleNewUpload}
              fileUrl={analysisResult.fileUrl}
              mimeType={analysisResult.mimeType}
              filename={analysisResult.filename}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default App

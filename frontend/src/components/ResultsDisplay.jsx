import DocumentPreview from './DocumentPreview';

function ResultsDisplay({ result, onNewUpload, fileUrl, mimeType, filename }) {
  // Parse manipulation likelihood if it's a string
  const getManipulationScore = () => {
    if (typeof result.manipulationLikelihood === 'number') {
      return result.manipulationLikelihood
    }
    if (typeof result.manipulationLikelihood === 'string') {
      const match = result.manipulationLikelihood.match(/(\d+)/)
      return match ? parseInt(match[1]) : 0
    }
    return 0
  }

  const manipulationScore = getManipulationScore()
  const isHighRisk = manipulationScore > 70
  const isMediumRisk = manipulationScore > 40 && manipulationScore <= 70
  const isLowRisk = manipulationScore <= 40

  return (
    <div className="w-full max-w-7xl mx-auto px-4">
      <div className="flex justify-between items-start mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Analysis Results</h2>
        <button
          onClick={onNewUpload}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Upload New Document
        </button>
      </div>

      {/* Responsive grid: stacked on mobile, side-by-side on large screens */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left column: Document Preview */}
        {fileUrl && (
          <div>
            <DocumentPreview
              fileUrl={fileUrl}
              mimeType={mimeType}
              filename={filename}
            />
          </div>
        )}

        {/* Right column: Analysis Results */}
        <div className="bg-white rounded-lg shadow-lg p-8">

      {/* Manipulation Risk Alert */}
      {isHighRisk && (
        <div className="mb-6 p-4 bg-red-100 border-l-4 border-red-500 rounded-r-lg">
          <div className="flex items-center">
            <svg
              className="h-6 w-6 text-red-500 mr-3"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>
              <p className="font-semibold text-red-800">High Risk of Manipulation</p>
              <p className="text-red-700 text-sm">This document requires immediate manual review</p>
            </div>
          </div>
        </div>
      )}

      {isMediumRisk && (
        <div className="mb-6 p-4 bg-yellow-100 border-l-4 border-yellow-500 rounded-r-lg">
          <div className="flex items-center">
            <svg
              className="h-6 w-6 text-yellow-500 mr-3"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>
              <p className="font-semibold text-yellow-800">Medium Risk</p>
              <p className="text-yellow-700 text-sm">Document shows some signs of potential manipulation</p>
            </div>
          </div>
        </div>
      )}

      {isLowRisk && (
        <div className="mb-6 p-4 bg-green-100 border-l-4 border-green-500 rounded-r-lg">
          <div className="flex items-center">
            <svg
              className="h-6 w-6 text-green-500 mr-3"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <p className="font-semibold text-green-800">Low Risk</p>
              <p className="text-green-700 text-sm">Document appears authentic</p>
            </div>
          </div>
        </div>
      )}

      {/* Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Document Type */}
        <div className="bg-gray-50 rounded-lg p-6">
          <div className="flex items-center mb-3">
            <svg
              className="h-6 w-6 text-blue-600 mr-3"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="text-lg font-semibold text-gray-800">Document Type</h3>
          </div>
          <p className="text-2xl font-bold text-gray-900">{result.documentType || 'Unknown'}</p>
        </div>

        {/* Person Name */}
        <div className="bg-gray-50 rounded-lg p-6">
          <div className="flex items-center mb-3">
            <svg
              className="h-6 w-6 text-blue-600 mr-3"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <h3 className="text-lg font-semibold text-gray-800">Person Name</h3>
          </div>
          <p className="text-2xl font-bold text-gray-900">{result.personName || 'Not found'}</p>
        </div>
      </div>

      {/* Manipulation Likelihood */}
      <div className="bg-gray-50 rounded-lg p-6">
        <div className="flex items-center mb-4">
          <svg
            className="h-6 w-6 text-blue-600 mr-3"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <h3 className="text-lg font-semibold text-gray-800">Manipulation Likelihood</h3>
        </div>

        <div className="flex items-center mb-2">
          <div className="flex-1">
            <div className="bg-gray-200 rounded-full h-4 overflow-hidden">
              <div
                className={`h-4 rounded-full transition-all duration-500 ${
                  isHighRisk
                    ? 'bg-red-500'
                    : isMediumRisk
                    ? 'bg-yellow-500'
                    : 'bg-green-500'
                }`}
                style={{ width: `${manipulationScore}%` }}
              ></div>
            </div>
          </div>
          <span className="ml-4 text-2xl font-bold text-gray-900">{manipulationScore}%</span>
        </div>

        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>Low</span>
          <span>Medium</span>
          <span>High</span>
        </div>
      </div>

      {/* Additional Details */}
      {result.additionalInfo && (
        <div className="mt-6 bg-gray-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Additional Information</h3>
          <p className="text-gray-700 whitespace-pre-wrap">{result.additionalInfo}</p>
        </div>
      )}

      {/* Confidence Score if available */}
      {result.confidence && (
        <div className="mt-4 text-sm text-gray-600">
          <p>Analysis Confidence: {result.confidence}</p>
        </div>
      )}
        </div>
      </div>
    </div>
  )
}

export default ResultsDisplay

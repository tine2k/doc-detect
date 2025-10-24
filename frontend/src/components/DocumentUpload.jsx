import { useState, useRef } from 'react'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

function DocumentUpload({ onAnalysisComplete, onAnalysisStart, onError, isAnalyzing }) {
  const [isDragging, setIsDragging] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const fileInputRef = useRef(null)

  const handleDragEnter = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)

    const files = e.dataTransfer.files
    if (files && files.length > 0) {
      handleFile(files[0])
    }
  }

  const handleFileSelect = (e) => {
    const files = e.target.files
    if (files && files.length > 0) {
      handleFile(files[0])
    }
  }

  const handleFile = async (file) => {
    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf']
    if (!allowedTypes.includes(file.type)) {
      onError('Please upload a valid image file (PNG, JPG, JPEG) or PDF')
      return
    }

    // Validate file size (10MB limit)
    const maxSize = 10 * 1024 * 1024
    if (file.size > maxSize) {
      onError('File size must be less than 10MB')
      return
    }

    // Upload file
    const formData = new FormData()
    formData.append('document', file)

    try {
      onAnalysisStart()
      setUploadProgress(0)

      const xhr = new XMLHttpRequest()

      // Track upload progress
      xhr.upload.addEventListener('progress', (e) => {
        if (e.lengthComputable) {
          const percentComplete = Math.round((e.loaded / e.total) * 100)
          setUploadProgress(percentComplete)
        }
      })

      // Handle completion
      xhr.addEventListener('load', () => {
        if (xhr.status === 200) {
          const response = JSON.parse(xhr.responseText)
          if (response.success) {
            // Pass the full response including file info
            onAnalysisComplete({
              ...response.data,
              fileUrl: response.fileUrl,
              mimeType: response.mimeType,
              filename: response.filename
            })
          } else {
            onError(response.error || 'Failed to analyze document')
          }
        } else {
          const response = JSON.parse(xhr.responseText)
          onError(response.error || 'Failed to upload document')
        }
        setUploadProgress(0)
      })

      // Handle errors
      xhr.addEventListener('error', () => {
        onError('Network error occurred during upload')
        setUploadProgress(0)
      })

      xhr.open('POST', `${API_BASE_URL}/api/documents/analyze`)
      xhr.send(formData)
    } catch (error) {
      onError(`Upload failed: ${error.message}`)
      setUploadProgress(0)
    }
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <div
        className={`border-3 border-dashed rounded-lg p-12 text-center transition-all cursor-pointer ${
          isDragging
            ? 'border-blue-500 bg-blue-50'
            : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
        } ${isAnalyzing ? 'opacity-50 cursor-not-allowed' : ''}`}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={!isAnalyzing ? handleClick : undefined}
      >
        <input
          ref={fileInputRef}
          type="file"
          className="hidden"
          accept="image/png,image/jpeg,image/jpg,application/pdf"
          onChange={handleFileSelect}
          disabled={isAnalyzing}
        />

        {!isAnalyzing ? (
          <>
            <svg
              className="mx-auto h-16 w-16 text-gray-400 mb-4"
              stroke="currentColor"
              fill="none"
              viewBox="0 0 48 48"
              aria-hidden="true"
            >
              <path
                d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="text-xl text-gray-700 font-semibold mb-2">
              Drop your document here
            </p>
            <p className="text-gray-500 mb-4">
              or click to browse your files
            </p>
            <p className="text-sm text-gray-400">
              Supported formats: PNG, JPG, JPEG, PDF (max 10MB)
            </p>
          </>
        ) : (
          <>
            <div className="flex flex-col items-center">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mb-4"></div>
              <p className="text-xl text-gray-700 font-semibold mb-2">
                {uploadProgress < 100 ? 'Uploading...' : 'Analyzing document...'}
              </p>
              {uploadProgress > 0 && uploadProgress < 100 && (
                <div className="w-full max-w-md mt-4">
                  <div className="bg-gray-200 rounded-full h-2.5">
                    <div
                      className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">{uploadProgress}%</p>
                </div>
              )}
              <p className="text-gray-500 mt-4">
                This may take a few moments...
              </p>
            </div>
          </>
        )}
      </div>

      <div className="mt-6 text-sm text-gray-600">
        <p className="font-semibold mb-2">What we analyze:</p>
        <ul className="list-disc list-inside space-y-1">
          <li>Document type (birth certificate, payslip, rental agreement, etc.)</li>
          <li>Person name identification</li>
          <li>Manipulation likelihood detection</li>
        </ul>
      </div>
    </div>
  )
}

export default DocumentUpload

import React, { useState, useRef } from 'react';
import { resumeAPI } from '../services/api.js';

const ResumeAnalyzer = () => {
  const [file, setFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [analysisResults, setAnalysisResults] = useState(null);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (selectedFile.type === 'application/pdf' || 
          selectedFile.type.includes('word') || 
          selectedFile.type === 'text/plain') {
        setFile(selectedFile);
        setError('');
      } else {
        setError('Please upload PDF, DOC, DOCX, or TXT file');
      }
    }
  };

  const handleAnalyze = async () => {
    if (!file) {
      setError('Please select a file first');
      return;
    }

    setIsAnalyzing(true);
    setError('');
    setUploadProgress(0);

    try {
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      const response = await resumeAPI.analyzeResume(file);
      
      clearInterval(progressInterval);
      setUploadProgress(100);
      
      setAnalysisResults(response.data);
      setAnalysisComplete(true);
      
    } catch (err) {
      setError(err.message || 'Failed to analyze resume');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      setFile(droppedFile);
      setError('');
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const resetAnalysis = () => {
    setFile(null);
    setAnalysisComplete(false);
    setUploadProgress(0);
    setAnalysisResults(null);
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">
            Resume Analyzer
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Get instant feedback on your resume with AI-powered analysis.
          </p>
        </div>

        {/* Error Display */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-200 p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Left Panel */}
          <div className="space-y-6">
            
            {/* Upload Card */}
            <div 
              className="bg-white/5 backdrop-blur-sm rounded-2xl border-2 border-dashed border-white/20 p-8 text-center cursor-pointer"
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={triggerFileInput}
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".pdf,.doc,.docx,.txt"
                className="hidden"
              />
              
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>

              <h3 className="text-xl font-semibold text-white mb-2">
                {file ? file.name : 'Upload Your Resume'}
              </h3>
              
              <p className="text-gray-400 text-sm">
                Supports: PDF, DOC, DOCX, TXT • Max 5MB
              </p>
            </div>

            {/* Progress Bar */}
            {isAnalyzing && (
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
                <div className="flex justify-between text-white mb-2">
                  <span>Analyzing...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  ></div>
                </div>
              </div>
            )}

            {/* Score Card */}
            {analysisComplete && analysisResults && (
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-green-400 to-blue-500 rounded-full mb-4">
                    <span className="text-2xl font-bold text-white">{analysisResults.score}/100</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">Overall Score</h3>
                  <p className="text-gray-400">
                    {analysisResults.summary}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right Panel */}
          <div className="space-y-6">
            
            {/* Strengths */}
            {analysisComplete && analysisResults && (
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
                <h3 className="text-xl font-semibold text-white mb-4">
                  Your Strengths
                </h3>
                <div className="space-y-2">
                  {analysisResults.strengths.map((strength, index) => (
                    <div key={index} className="flex items-center gap-3 text-green-400">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span className="text-white">{strength}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Improvements */}
            {analysisComplete && analysisResults && (
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
                <h3 className="text-xl font-semibold text-white mb-4">
                  Areas for Improvement
                </h3>
                
                <div className="space-y-6">
                  {analysisResults.improvements.map((category, categoryIndex) => (
                    <div key={categoryIndex} className="space-y-3">
                      <h4 className="text-lg font-medium text-white border-b border-white/10 pb-2">
                        {category.category}
                      </h4>
                      <div className="space-y-2">
                        {category.items.map((item, itemIndex) => (
                          <div key={itemIndex} className="flex items-start gap-3 text-gray-300">
                            <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-sm">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4">
              {analysisComplete ? (
                <>
                  <button 
                    onClick={resetAnalysis}
                    className="flex-1 px-6 py-3 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/10"
                  >
                    Analyze Another Resume
                  </button>
                </>
              ) : (
                <button 
                  onClick={handleAnalyze}
                  disabled={isAnalyzing || !file}
                  className="flex-1 px-6 py-4 bg-gradient-to-r from-white to-gray-300 text-black font-semibold rounded-lg disabled:opacity-50"
                >
                  {isAnalyzing ? 'Analyzing...' : 'Analyze Resume'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeAnalyzer;
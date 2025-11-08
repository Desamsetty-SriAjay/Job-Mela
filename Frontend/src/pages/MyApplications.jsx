import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { jobsAPI } from '../services/api';

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchMyApplications();
  }, []);

  const fetchMyApplications = async () => {
    try {
      setLoading(true);
      const response = await jobsAPI.getMyApplications();
      if (response.success) {
        setApplications(response.data);
      }
    } catch (err) {
      setError('Failed to fetch your applications');
      console.error('Error fetching applications:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-xl">Loading your applications...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-400 text-xl mb-4">⚠️</div>
          <p className="text-white text-xl mb-4">{error}</p>
          <button
            onClick={fetchMyApplications}
            className="px-6 py-3 bg-white text-black font-semibold rounded-lg"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl lg:text-5xl font-bold text-white mb-4">
            My <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Applications</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Track all the jobs you've applied to and monitor your application status
          </p>
        </div>

        {/* Applications Count */}
        <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-white mb-2">
                Application Summary
              </h2>
              <p className="text-gray-400">
                You have applied to {applications.length} job{applications.length !== 1 ? 's' : ''}
              </p>
            </div>
            <div className="text-right">
              <button
                onClick={() => navigate('/jobs')}
                className="px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors"
              >
                Browse More Jobs
              </button>
            </div>
          </div>
        </div>

        {/* Applications List */}
        <div className="space-y-6">
          {applications.length > 0 ? (
            applications.map(application => (
              <div
                key={application.id}
                className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 transition-all duration-300 hover:border-white/30 group"
              >
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <div className="w-8 h-8 bg-gradient-to-r from-white/30 to-white/20 rounded flex items-center justify-center text-white font-bold text-sm">
                        {application.job?.companyName?.charAt(0) || 'C'}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2">
                        <div>
                          <h3 className="text-xl font-semibold text-white group-hover:text-gray-200 transition-colors">
                            {application.job?.companyName || 'Unknown Company'}
                          </h3>
                          <p className="text-blue-300 font-medium text-lg mt-1">
                            {application.job?.jobRole || 'Unknown Role'}
                          </p>
                        </div>
                        <div className="mt-2 sm:mt-0 text-right">
                          <span className="text-gray-400 text-sm">
                            Applied on {formatDate(application.appliedAt)}
                          </span>
                        </div>
                      </div>

                      {/* Job Details */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-gray-300">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            </svg>
                            <span>{application.job?.location || 'Location not specified'}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-300">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6" />
                            </svg>
                            <span>{application.job?.jobType || 'Type not specified'}</span>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-gray-300">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            <span>{application.fullName}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-300">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            <span>{application.email}</span>
                          </div>
                        </div>
                      </div>

                      {/* Application Details */}
                      <div className="mt-4 p-4 bg-white/5 rounded-lg">
                        <h4 className="text-white font-medium mb-2">Application Details</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-400">Phone: </span>
                            <span className="text-white">{application.phoneNumber}</span>
                          </div>
                          <div>
                            <span className="text-gray-400">Current Company: </span>
                            <span className="text-white">{application.currentCompany || 'Not specified'}</span>
                          </div>
                          {application.portfolioUrl && (
                            <div>
                              <span className="text-gray-400">Portfolio: </span>
                              <a href={application.portfolioUrl} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                                View Portfolio
                              </a>
                            </div>
                          )}
                          {application.linkedinUrl && (
                            <div>
                              <span className="text-gray-400">LinkedIn: </span>
                              <a href={application.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                                View Profile
                              </a>
                            </div>
                          )}
                        </div>
                        {application.coverLetter && (
                          <div className="mt-3">
                            <span className="text-gray-400">Cover Letter: </span>
                            <p className="text-white text-sm mt-1 line-clamp-2">
                              {application.coverLetter}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">No applications yet</h3>
              <p className="text-gray-400 mb-6">Start applying to jobs to see them here</p>
              <button
                onClick={() => navigate('/jobs')}
                className="px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors"
              >
                Browse Jobs
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyApplications;
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { jobsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const PostedJobs = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteLoading, setDeleteLoading] = useState(null);
  const [showApplications, setShowApplications] = useState(null);
const [applications, setApplications] = useState({});
const [applicationsLoading, setApplicationsLoading] = useState({});

  // Redirect if not authenticated
  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    fetchMyJobs();
  }, []);
  const fetchMyJobs = async () => {
    try {
      setLoading(true);
      const response = await jobsAPI.getMyJobs();
      if (response.success) {
        setJobs(response.data);
      } else {
        setError('Failed to fetch your jobs');
      }
    } catch (err) {
      setError('Failed to fetch your jobs');
      console.error('Error fetching jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  // Add this function to fetch applications for a job
const fetchApplications = async (jobId) => {
  try {
    setApplicationsLoading(prev => ({ ...prev, [jobId]: true }));
    const response = await jobsAPI.getJobApplications(jobId);
    if (response.success) {
      setApplications(prev => ({ ...prev, [jobId]: response.data }));
    }
  } catch (err) {
    console.error('Error fetching applications:', err);
  } finally {
    setApplicationsLoading(prev => ({ ...prev, [jobId]: false }));
  }
};

// Add this function to toggle applications view
const toggleApplications = (jobId) => {
  if (showApplications === jobId) {
    setShowApplications(null);
  } else {
    setShowApplications(jobId);
    if (!applications[jobId]) {
      fetchApplications(jobId);
    }
  }
};

const getFileExtension = (filename) => {
  if (!filename) return '';
  const lastIndex = filename.lastIndexOf('.');
  return lastIndex === -1 ? '' : filename.substring(lastIndex);
};

  const handleDeleteJob = async (jobId) => {
    if (!window.confirm('Are you sure you want to delete this job? This action cannot be undone.')) {
      return;
    }

    try {
      setDeleteLoading(jobId);
      const response = await jobsAPI.deleteJob(jobId);
      if (response.success) {
        // Remove the deleted job from the list
        setJobs(jobs.filter(job => job.id !== jobId));
      } else {
        setError('Failed to delete job');
      }
    } catch (err) {
      setError('Failed to delete job');
      console.error('Error deleting job:', err);
    } finally {
      setDeleteLoading(null);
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
          <p className="text-white text-xl">Loading your jobs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 mb-6">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-white/80">Manage Your Jobs</span>
          </div>
          <h1 className="text-3xl lg:text-5xl font-bold text-white mb-4">
            My <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Posted Jobs</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Manage and track all the jobs you've posted
          </p>
        </div>

        {error && (
          <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-between items-center mb-6">
          <div className="text-white">
            <span className="text-gray-400">Total Jobs: </span>
            <span className="font-semibold">{jobs.length}</span>
          </div>
          <button
            onClick={() => navigate('/postjob')}
            className="px-6 py-3 bg-white text-black font-semibold rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            Post New Job
          </button>
        </div>

        {/* Jobs List */}
        <div className="space-y-6">
          {jobs.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6m0 0V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">No Jobs Posted Yet</h3>
              <p className="text-gray-400 mb-6">Start by posting your first job opportunity</p>
              <button
                onClick={() => navigate('/post-job')}
                className="px-6 py-3 bg-white text-black font-semibold rounded-lg transition-all duration-300 hover:scale-105"
              >
                Post Your First Job
              </button>
            </div>
          ) : (
            jobs.map(job => (
              <div
                key={job.id}
                className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 transition-all duration-300 hover:border-white/20"
              >
                <div className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                    {/* Job Info */}
                    <div className="flex-1">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <div className="w-8 h-8 bg-gradient-to-r from-white/30 to-white/20 rounded flex items-center justify-center text-white font-bold text-sm">
                            {job.companyName.charAt(0)}
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-2">
                            <h3 className="text-xl font-semibold text-white mb-1">
                              {job.jobRole}
                            </h3>
                            <span className="text-gray-400 text-sm whitespace-nowrap">
                              Posted: {formatDate(job.postedAt)}
                            </span>
                          </div>
                          <p className="text-blue-300 font-medium text-lg mb-2">
                            {job.companyName}
                          </p>
                          <div className="flex flex-wrap items-center gap-4 text-gray-300 text-sm">
                            <div className="flex items-center gap-2">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                              </svg>
                              <span>{job.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              <span className="px-2 py-1 bg-green-500/20 text-green-300 rounded text-xs border border-green-500/30">
                                {job.jobType}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              <span className={`px-2 py-1 rounded text-xs border ${job.isActive ? 'bg-green-500/20 text-green-300 border-green-500/30' : 'bg-red-500/20 text-red-300 border-red-500/30'}`}>
                                {job.isActive ? 'Active' : 'Inactive'}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Job Description Preview */}
                      <p className="text-gray-300 text-sm mb-4 line-clamp-2">
                        {job.jobDescription}
                      </p>

                      {/* Skills */}
                      <div>
                        <h4 className="text-white text-sm font-medium mb-2">Required Skills:</h4>
                        <div className="flex flex-wrap gap-2">
                          {job.requiredSkills && job.requiredSkills.length > 0 ? (
                            job.requiredSkills.map((skill, index) => (
                              <span
                                key={index}
                                className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs border border-blue-500/30"
                              >
                                {skill}
                              </span>
                            ))
                          ) : (
                            <span className="text-gray-500 text-xs">No specific skills required</span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Applications Section */}
<div className="mt-4 pt-4 border-t border-white/10">
  <button
    onClick={() => toggleApplications(job.id)}
    className="flex items-center gap-2 text-blue-300 hover:text-blue-200 transition-colors text-sm font-medium"
  >
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414V19a2 2 0 01-2 2z" />
    </svg>
    View Applications ({applications[job.id]?.length || 0})
    <svg className={`w-4 h-4 transition-transform ${showApplications === job.id ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  </button>

  {showApplications === job.id && (
    <div className="mt-4 space-y-4">
      {applicationsLoading[job.id] ? (
        <div className="text-center py-4">
          <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin mx-auto"></div>
          <p className="text-gray-400 text-sm mt-2">Loading applications...</p>
        </div>
      ) : applications[job.id] && applications[job.id].length > 0 ? (
        applications[job.id].map(application => (
          <div key={application.id} className="bg-white/5 rounded-lg p-4 border border-white/10">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h5 className="text-white font-semibold">{application.fullName}</h5>
                <p className="text-gray-300 text-sm">{application.email}</p>
              </div>
              <span className="text-gray-400 text-xs">
                {new Date(application.appliedAt).toLocaleDateString()}
              </span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-300 mb-3">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {application.phoneNumber}
              </div>
              {application.currentCompany && (
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  {application.currentCompany}
                </div>
              )}
            </div>

            {application.coverLetter && (
              <div className="mb-3">
                <p className="text-gray-400 text-sm font-medium mb-1">Cover Letter:</p>
                <p className="text-gray-300 text-sm line-clamp-3">{application.coverLetter}</p>
              </div>
            )}

            <div className="flex gap-2">
              {application.linkedinUrl && (
                <a 
                  href={application.linkedinUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded text-xs border border-blue-500/30 hover:bg-blue-500/30 transition-colors"
                >
                  LinkedIn
                </a>
              )}
              {application.portfolioUrl && (
                <a 
                  href={application.portfolioUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-3 py-1 bg-green-500/20 text-green-300 rounded text-xs border border-green-500/30 hover:bg-green-500/30 transition-colors"
                >
                  Portfolio
                </a>
              )}
              {application.resumeFilePath && (
  <button
    onClick={async () => {
      try {
        const blob = await jobsAPI.downloadResume(application.resumeFilePath);
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = url;
        a.download = `resume_${application.fullName}${getFileExtension(application.resumeFilePath)}`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
      } catch (err) {
        console.error('Error downloading resume:', err);
        setError('Failed to download resume');
      }
    }}
    className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded text-xs border border-purple-500/30 hover:bg-purple-500/30 transition-colors"
  >
    Download Resume
  </button>
)}
            </div>
          </div>
        ))
      ) : (
        <div className="text-center py-4 text-gray-400 text-sm">
          No applications yet
        </div>
      )}
    </div>
  )}
</div>

                    {/* Actions */}
                    <div className="flex lg:flex-col gap-2">
                      <button
                        onClick={() => navigate(`/jobs`)}
                        className="px-4 py-2 bg-white/10 border border-white/20 text-white rounded-lg hover:bg-white/20 transition-colors text-sm"
                      >
                        View
                      </button>
                      <button
                        onClick={() => handleDeleteJob(job.id)}
                        disabled={deleteLoading === job.id}
                        className="px-4 py-2 bg-red-500/20 border border-red-500/30 text-red-300 rounded-lg hover:bg-red-500/30 transition-colors text-sm disabled:opacity-50"
                      >
                        {deleteLoading === job.id ? 'Deleting...' : 'Delete'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default PostedJobs;
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { jobsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    jobType: '',
    location: ''
  });

  const navigate = useNavigate();
  const { isAuthenticated } = useAuth(); // Use the auth context

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const response = await jobsAPI.getAllJobs();
      if (response.success) {
        const jobsData = response.data.map(job => ({
          id: job.id,
          role: job.jobRole || 'Developer',
          company: job.companyName,
          location: job.location,
          type: job.jobType,
          posted: formatDate(job.postedAt),
          skills: job.requiredSkills || [],
        }));
        setJobs(jobsData);
        setFilteredJobs(jobsData);
      }
    } catch (err) {
      setError('Failed to fetch jobs');
      console.error('Error fetching jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  useEffect(() => {
    let results = jobs;

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      results = results.filter(
        job =>
          job.company.toLowerCase().includes(term) ||
          job.role.toLowerCase().includes(term) ||
          job.type.toLowerCase().includes(term) ||
          job.skills.some(skill => skill.toLowerCase().includes(term))
      );
    }

    if (filters.jobType) {
      results = results.filter(job => job.type === filters.jobType);
    }

    if (filters.location) {
      results = results.filter(job =>
        job.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    setFilteredJobs(results);
  }, [searchTerm, filters, jobs]);

  const handleSearch = (e) => setSearchTerm(e.target.value);

  const handleFilterChange = (type, value) => {
    setFilters(prev => ({ ...prev, [type]: value }));
  };

  const clearFilters = () => {
    setSearchTerm('');
    setFilters({ jobType: '', location: '' });
  };

  const handleApply = (jobId) => {
    console.log('isAuthenticated:', isAuthenticated); // Debug log
    if (!isAuthenticated) {
      alert('Please login first to apply for this job.');
      navigate('/login');
      return;
    }
    // If logged in, proceed to apply page
    navigate(`/apply/${jobId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-xl">Loading jobs...</p>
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
            onClick={fetchJobs}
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
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl lg:text-5xl font-bold text-white mb-4">
            Find Your <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Dream Job</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Discover job opportunities from top companies worldwide
          </p>
        </div>

        {/* Search & Filters */}
        <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-4 mb-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-3">
            {/* Search */}
            <div className="lg:col-span-2">
              <div className="relative">
                <svg className="w-5 h-5 text-gray-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search roles, companies, or skills..."
                  value={searchTerm}
                  onChange={handleSearch}
                  className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-white/40 transition-colors"
                />
              </div>
            </div>

            {/* Job Type */}
            <div>
              <select
                value={filters.jobType}
                onChange={(e) => handleFilterChange('jobType', e.target.value)}
                className="w-full px-3 py-2 bg-white/5 backdrop-blur-sm border border-white/20 rounded-lg text-white focus:outline-none focus:border-white/40 focus:ring-2 focus:ring-white/30 transition-all cursor-pointer"
              >
                <option value="" className="bg-[#0f172a] text-white">All Types</option>
                <option value="FULL_TIME" className="bg-[#0f172a] text-white">Full-time</option>
                <option value="PART_TIME" className="bg-[#0f172a] text-white">Part-time</option>
                <option value="REMOTE" className="bg-[#0f172a] text-white">Remote</option>
                <option value="CONTRACT" className="bg-[#0f172a] text-white">Contract</option>
                <option value="INTERNSHIP" className="bg-[#0f172a] text-white">Internship</option>
              </select>
            </div>

            {/* Location */}
            <div>
              <input
                type="text"
                placeholder="Location..."
                value={filters.location}
                onChange={(e) => handleFilterChange('location', e.target.value)}
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-white/40 transition-colors"
              />
            </div>
          </div>

          <div className="flex justify-between items-center mt-3">
            <div className="text-gray-400 text-sm">
              {filteredJobs.length} of {jobs.length} jobs
            </div>
            <button
              onClick={clearFilters}
              className="text-white/70 hover:text-white transition-colors text-sm"
            >
              Clear filters
            </button>
          </div>
        </div>

        {/* Jobs List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredJobs.map(job => (
            <div
              key={job.id}
              className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 transition-all duration-300 hover:scale-105 hover:shadow-xl group hover:border-white/30"
            >
              <div className="p-6">
                {/* Company Logo and Info */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <div className="w-8 h-8 bg-gradient-to-r from-white/30 to-white/20 rounded flex items-center justify-center text-white font-bold text-sm">
                      {job.company.charAt(0)}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-semibold text-white group-hover:text-gray-200 transition-colors truncate">
                        {job.company}
                      </h3>
                      <span className="text-gray-400 text-xs whitespace-nowrap ml-2">
                        {job.posted}
                      </span>
                    </div>
                    <p className="text-blue-300 font-medium text-sm mb-3">
                      {job.role}
                    </p>
                  </div>
                </div>

                {/* Location and Type */}
                <div className="flex items-center justify-between text-gray-300 text-sm mb-4">
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="truncate">{job.location}</span>
                  </div>
                  <span className="px-2 py-1 bg-green-500/20 text-green-300 rounded text-xs border border-green-500/30">
                    {job.type}
                  </span>
                </div>

                {/* Skills Section */}
                <div className="mb-6">
                  <h4 className="text-white text-sm font-medium mb-3">Required Skills:</h4>
                  <div className="flex flex-wrap gap-2">
                    {job.skills && job.skills.length > 0 ? (
                      job.skills.slice(0, 4).map((skill, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-900/20 text-blue-300 rounded-full text-xs border border-blue-500/30"
                        >
                          {skill}
                        </span>
                      ))
                    ) : (
                      <span className="text-gray-500 text-xs">No specific skills required</span>
                    )}
                    {job.skills && job.skills.length > 4 && (
                      <span className="px-2 py-1 bg-gray-500/20 text-gray-400 rounded-full text-xs border border-gray-500/30">
                        +{job.skills.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => handleApply(job.id)}
                  className="w-full py-3 bg-white text-black font-semibold rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg group-hover:bg-gray-100"
                >
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No Jobs */}
        {filteredJobs.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-xl font-semibold text-white mb-2">No jobs found</h3>
            <p className="text-gray-400 mb-4">Try adjusting your search or filters</p>
            <button
              onClick={clearFilters}
              className="px-6 py-2 bg-white text-black font-semibold rounded-lg transition-all duration-300 hover:scale-105"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Jobs;
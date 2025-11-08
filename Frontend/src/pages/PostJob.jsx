import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { jobsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const PostJob = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [jobPosted, setJobPosted] = useState(false);
  const [formData, setFormData] = useState({
    companyName: '',
    jobRole: '',
    location: '',
    jobType: 'FULL_TIME',
    jobDescription: '',
    requiredSkills: [],
    companyInformation: ''
  });

  const [currentSkill, setCurrentSkill] = useState('');

  // Check if we're on the posted jobs page
  const isPostedJobsPage = location.pathname === '/posted-jobs';

  // Redirect if not authenticated
  React.useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSkillAdd = () => {
    if (currentSkill.trim() && !formData.requiredSkills.includes(currentSkill.trim())) {
      setFormData(prev => ({
        ...prev,
        requiredSkills: [...prev.requiredSkills, currentSkill.trim()]
      }));
      setCurrentSkill('');
    }
  };

  const handleSkillRemove = (skillToRemove) => {
    setFormData(prev => ({
      ...prev,
      requiredSkills: prev.requiredSkills.filter(skill => skill !== skillToRemove)
    }));
  };

  const handleSkillKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSkillAdd();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await jobsAPI.postJob(formData);
      if (response.success) {
        setJobPosted(true);
      }
    } catch (err) {
      setError('Failed to post job. Please try again.');
      console.error('Error posting job:', err);
    } finally {
      setLoading(false);
    }
  };

  if (jobPosted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full text-center">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8">
            <div className="w-20 h-20 bg-green-400/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Job Posted Successfully!</h2>
            <p className="text-gray-300 mb-6">
              Your job listing for <span className="font-semibold text-white">{formData.jobRole}</span> at{' '}
              <span className="font-semibold text-white">{formData.companyName}</span> has been published.
            </p>
            <div className="space-y-4">
              <button
                onClick={() => navigate('/jobs')}
                className="w-full py-3 bg-white text-black font-semibold rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                View Job Listing
              </button>
              <button
                onClick={() => navigate('/posted-jobs')}
                className="w-full py-3 bg-blue-500 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                View My Posted Jobs
              </button>
              <button
                onClick={() => {
                  setJobPosted(false);
                  setFormData({
                    companyName: '',
                    jobRole: '',
                    location: '',
                    jobType: 'FULL_TIME',
                    jobDescription: '',
                    requiredSkills: [],
                    companyInformation: ''
                  });
                }}
                className="w-full py-3 border-2 border-white/30 text-white font-semibold rounded-lg transition-all duration-300 hover:bg-white/10 hover:border-white/50"
              >
                Post Another Job
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Navigation Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-1">
            <div className="flex space-x-1">
              <button
                onClick={() => navigate('/post-job')}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  !isPostedJobsPage 
                    ? 'bg-white text-black shadow-lg' 
                    : 'text-white hover:bg-white/10'
                }`}
              >
                Post New Job
              </button>
              <button
                onClick={() => navigate('/posted-jobs')}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  isPostedJobsPage 
                    ? 'bg-white text-black shadow-lg' 
                    : 'text-white hover:bg-white/10'
                }`}
              >
                My Posted Jobs
              </button>
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 mb-6">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-white/80">Hire Top Talent</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Post a <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">Job</span>
          </h1>
          <p className="text-xl text-gray-300">Reach thousands of qualified candidates easily.</p>
        </div>

        {error && (
          <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 lg:p-8"
        >
          {/* ... rest of your existing form code remains the same ... */}
          <div className="space-y-8">
            {/* Basic Information */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-400/20 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                Basic Information
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">Company Name *</label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
                    placeholder="Your company name"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">Job Role *</label>
                  <input
                    type="text"
                    name="jobRole"
                    value={formData.jobRole}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
                    placeholder="e.g., Frontend Developer, Java Fullstack Developer"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">Location *</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
                    placeholder="e.g., Remote / New York"
                  />
                </div>
               <div>
  <label className="block text-gray-300 text-sm font-medium mb-2">
    Job Type *
  </label>
  <select
    name="jobType"
    value={formData.jobType}
    onChange={handleInputChange}
    className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/20 rounded-lg text-white focus:outline-none focus:border-white/40 focus:ring-2 focus:ring-white/30 transition-all cursor-pointer"
  >
    <option value="FULL_TIME" className="bg-[#0f172a] text-white">
      Full-time
    </option>
    <option value="PART_TIME" className="bg-[#0f172a] text-white">
      Part-time
    </option>
    <option value="REMOTE" className="bg-[#0f172a] text-white">
      Remote
    </option>
    <option value="CONTRACT" className="bg-[#0f172a] text-white">
      Contract
    </option>
    <option value="INTERNSHIP" className="bg-[#0f172a] text-white">
      Internship
    </option>
  </select>
</div>
              </div>
            </section>

            {/* Job Description */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-green-400/20 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                Job Description
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">Job Description *</label>
                  <textarea
                    name="jobDescription"
                    value={formData.jobDescription}
                    onChange={handleInputChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
                    placeholder="Describe the role and expectations..."
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">Company Information</label>
                  <textarea
                    name="companyInformation"
                    value={formData.companyInformation}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
                    placeholder="Tell about your company..."
                  />
                </div>
              </div>
            </section>

            {/* Skills */}
            <section>
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-purple-400/20 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                    />
                  </svg>
                </div>
                Required Skills
              </h2>
              <div>
                <div className="flex gap-3 mb-4">
                  <input
                    type="text"
                    value={currentSkill}
                    onChange={(e) => setCurrentSkill(e.target.value)}
                    onKeyPress={handleSkillKeyPress}
                    className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400"
                    placeholder="e.g., React, Node.js, Java, Python"
                  />
                  <button
                    type="button"
                    onClick={handleSkillAdd}
                    className="px-6 py-3 bg-white/10 border border-white/20 text-white rounded-lg hover:bg-white/20 transition-colors"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.requiredSkills.map((skill, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-2 px-3 py-2 bg-white/10 text-white rounded-full border border-white/20"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => handleSkillRemove(skill)}
                        className="w-4 h-4 hover:text-red-400 transition-colors"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* Submit */}
            <section>
              <div className="flex gap-4 mt-6">
                <button
                  type="button"
                  onClick={() => navigate('/jobs')}
                  className="flex-1 px-6 py-4 border-2 border-white/30 text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 px-6 py-4 bg-white text-black font-semibold rounded-lg hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Posting Job...' : 'Post Job'}
                </button>
              </div>
            </section>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostJob;
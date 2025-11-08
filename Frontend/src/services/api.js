const API_BASE_URL =import.meta.env.VITE_API_URL;


const getAuthHeaders = () => {
  try {
    const token = localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : '',
    };
  } catch (error) {
    console.error('Error getting auth headers:', error);
    return {
      'Content-Type': 'application/json',
    };
  }
};


const handleResponse = async (response) => {
  console.log('API Response status:', response.status, response.statusText);
  
  if (!response.ok) {
    let errorMessage = `HTTP error! status: ${response.status}`;
    try {
      const errorData = await response.json();
      errorMessage = errorData.message || errorData.error || errorMessage;
    } catch (parseError) {
      
      errorMessage = response.statusText || errorMessage;
    }
    throw new Error(errorMessage);
  }
  
  try {
    const data = await response.json();
    console.log('API Response data:', data);
    return data;
  } catch (parseError) {
    throw new Error('Failed to parse JSON response');
  }
};

// Enhanced API calls with timeout and error handling
const fetchWithTimeout = (url, options = {}, timeout = 8000) => {
  return Promise.race([
    fetch(url, options),
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Request timeout')), timeout)
    )
  ]);
};

// AUTH API
export const authAPI = {
  register: async (userData) => {
    const response = await fetchWithTimeout(`${API_BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });
    return handleResponse(response);
  },

  login: async (credentials) => {
    const response = await fetchWithTimeout(`${API_BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });
    return handleResponse(response);
  },
};

// RESUME API
export const resumeAPI = {
  analyzeResume: async (file, jobDescription = '') => {
    const formData = new FormData();
    formData.append('file', file);
    if (jobDescription) {
      formData.append('jobDescription', jobDescription);
    }

    const token = localStorage.getItem('token');
    
    const response = await fetch(`${API_BASE_URL}/api/resume/analyze`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to analyze resume');
    }

    return response.json();
  },
};

// JOBS API
export const jobsAPI = {
  getAllJobs: async () => {
    console.log('Fetching all jobs...');
    const headers = getAuthHeaders();
    const response = await fetchWithTimeout(`${API_BASE_URL}/api/jobs/public/all`, {
      headers: headers
    });
    return handleResponse(response);
  },

  getJobById: async (jobId) => {
    console.log('Fetching job by ID:', jobId);
    const response = await fetchWithTimeout(`${API_BASE_URL}/api/jobs/public/${jobId}`);
    return handleResponse(response);
  },

  applyForJob: async (jobId, applicationData, resumeFile) => {
    console.log('Applying for job:', jobId, applicationData);
    
    const formData = new FormData();
    
    // Add application data as JSON string
    const applicationBlob = new Blob([JSON.stringify({
      fullName: applicationData.fullName,
      email: applicationData.email,
      phoneNumber: applicationData.phoneNumber,
      currentCompany: applicationData.currentCompany,
      portfolioUrl: applicationData.portfolioUrl,
      linkedinUrl: applicationData.linkedinUrl,
      coverLetter: applicationData.coverLetter
    })], {
      type: 'application/json'
    });
    
    formData.append('application', applicationBlob);
    
    // Add resume file
    formData.append('resume', resumeFile);
    
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_BASE_URL}/api/applications/job/${jobId}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        // Don't set Content-Type - let browser set it with boundary
      },
      body: formData,
    });
    
    return handleResponse(response);
  },

  getJobApplications: async (jobId) => {
    console.log('Fetching applications for job:', jobId);
    const response = await fetchWithTimeout(`${API_BASE_URL}/api/applications/job/${jobId}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  getMyApplications: async () => {
    console.log('Fetching my applications');
    const response = await fetchWithTimeout(`${API_BASE_URL}/api/applications/my-applications`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  getEmployerApplications: async () => {
    console.log('Fetching employer applications');
    const response = await fetchWithTimeout(`${API_BASE_URL}/api/applications/employer/applications`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  postJob: async (jobData) => {
    console.log('Posting job:', jobData);
    const response = await fetchWithTimeout(`${API_BASE_URL}/api/jobs`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(jobData),
    });
    return handleResponse(response);
  },

  getMyJobs: async () => {
    console.log('Fetching my jobs...');
    const response = await fetchWithTimeout(`${API_BASE_URL}/api/jobs/my-jobs`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  deleteJob: async (jobId) => {
    console.log('Deleting job:', jobId);
    const response = await fetchWithTimeout(`${API_BASE_URL}/api/jobs/${jobId}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    return handleResponse(response);
  },

  searchJobsByCompany: async (companyName) => {
    console.log('Searching jobs by company:', companyName);
    const response = await fetchWithTimeout(`${API_BASE_URL}/api/jobs/public/search/company?companyName=${encodeURIComponent(companyName)}`);
    return handleResponse(response);
  },

  searchJobsByLocation: async (location) => {
    console.log('Searching jobs by location:', location);
    const response = await fetchWithTimeout(`${API_BASE_URL}/api/jobs/public/search/location?location=${encodeURIComponent(location)}`);
    return handleResponse(response);
  },

  searchJobsByRole: async (jobRole) => {
    console.log('Searching jobs by role:', jobRole);
    const response = await fetchWithTimeout(`${API_BASE_URL}/api/jobs/public/search/role?jobRole=${encodeURIComponent(jobRole)}`);
    return handleResponse(response);
  },

  getJobsByType: async (jobType) => {
    console.log('Fetching jobs by type:', jobType);
    const response = await fetchWithTimeout(`${API_BASE_URL}/api/jobs/public/type?jobType=${encodeURIComponent(jobType)}`);
    return handleResponse(response);
  },

  downloadResume: async (fileName) => {
    console.log('Downloading resume:', fileName);
    const response = await fetchWithTimeout(`${API_BASE_URL}/api/applications/resume/${fileName}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });
    
    if (!response.ok) {
      throw new Error('Failed to download resume');
    }
    
    return response.blob();
  }
};
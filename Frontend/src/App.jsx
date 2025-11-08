import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Home from "./pages/Home"
import UserAuth from "./pages/UserAuth"
import Navbar from './components/Navbar';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import Jobs from './pages/Jobs';
import ApplyJob from './pages/ApplyJob';
import PostJob from './pages/PostJob';
import Footer from './components/Footer';
import MyApplications from './pages/MyApplications';
import PostedJobs from './components/PostedJobs';
const App = () => {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
        <Navbar/>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path="/login" element={<UserAuth/>} />
          <Route path="/resume-analyzer" element={<ResumeAnalyzer/>} />
          <Route path="/jobs" element={<Jobs/>} />
          <Route path="/apply/:jobId" element={<ApplyJob/>} />
          <Route path="/postjob" element={<PostJob/>} />
          <Route path="/posted-jobs" element={<PostedJobs />} />
          <Route path="/my-applications" element={<MyApplications />} />
        </Routes>
        <Footer/>
      </div>
    </AuthProvider>
  )
}

export default App;
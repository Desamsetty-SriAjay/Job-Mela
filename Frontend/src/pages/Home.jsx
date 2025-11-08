import React from 'react';
import home from "../assets/home.jpg";
import image from "../assets/image.png"
import image1 from "../assets/image1.png"
import image2 from "../assets/image2.png"
import image3 from "../assets/image3.png"
import image4 from "../assets/image4.png"
import image5 from "../assets/image5.png"
import image6 from "../assets/image6.png"
import image7 from "../assets/image7.png"
import image9 from "../assets/image9.png"
import image10 from "../assets/image10.webp"
import image11 from "../assets/image11.webp"
import image12 from "../assets/image12.webp"
import { Link } from 'react-router-dom';
const Home = () => {
  return (
    <div className='min-h-screen bg-gradient-to-br from-black via-gray-900 to-black'>
      {/* Hero Section */}
      <div className='min-h-screen flex flex-col lg:flex-row items-center justify-between px-6 lg:px-20 py-12'>
        {/* Left Panel */}
        <div className='flex-1 max-w-2xl text-center lg:text-left mb-12 lg:mb-0'>
          <div className='space-y-6'>
            {/* Badge */}
            <div className='inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20'>
              <div className='w-2 h-2 bg-green-400 rounded-full animate-pulse'></div>
              <span className='text-sm font-medium text-white/80'>Your Career Journey Starts Here</span>
            </div>

            {/* Main Heading */}
            <h1 className='text-5xl lg:text-7xl font-bold leading-tight text-white'>
              Find a job that 
              <span className='bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent'> suits</span>
              <br />
              your 
              <span className='bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent'> interests</span>
              <br />
              and 
              <span className='bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent'> skills</span>
            </h1>

            {/* Subtitle */}
            <p className='text-xl lg:text-2xl text-gray-300 leading-relaxed max-w-2xl'>
              Don't wait for opportunities — 
              <span className='font-semibold text-white'> create them</span>. 
              Your dream career is just a click away.
            </p>

            {/* CTA Buttons */}
            <div className='flex flex-col sm:flex-row gap-4 pt-6'>
              <Link to="/Jobs" className='group relative px-8 py-4 bg-white text-black font-semibold rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl'>
               <span className='relative z-10'>Explore Jobs</span>
                <div className='absolute inset-0 bg-gradient-to-r from-white to-gray-200 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300'></div>
              </Link>
             
              <Link to="/resume-analyzer" className='group px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-lg transition-all duration-300 hover:bg-white/10 hover:border-white/50 hover:scale-105 backdrop-blur-sm'>
               <span className='flex items-center justify-center gap-2'>
                  Analyze Resume
                  <svg className='w-5 h-5 transition-transform group-hover:translate-x-1' fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </Link>
          
            </div>

            {/* Stats */}
            <div className='flex flex-wrap gap-8 pt-12 justify-center lg:justify-start'>
              <div className='text-center'>
                <div className='text-2xl font-bold text-white'>50K+</div>
                <div className='text-gray-400 text-sm'>Jobs Available</div>
              </div>
              <div className='text-center'>
                <div className='text-2xl font-bold text-white'>98%</div>
                <div className='text-gray-400 text-sm'>Success Rate</div>
              </div>
              <div className='text-center'>
                <div className='text-2xl font-bold text-white'>24/7</div>
                <div className='text-gray-400 text-sm'>Support</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className='flex-1 flex justify-center lg:justify-end relative'>
          <div className='relative'>
            {/* Background Glow */}
            <div className='absolute -inset-4 bg-gradient-to-r from-white/20 to-transparent rounded-2xl blur-xl opacity-30'></div>
            
            {/* Image Container */}
            <div className='relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500'>
              <img 
                src={home} 
                alt="Professional career development" 
                className='w-full max-w-lg lg:max-w-xl object-cover rounded-2xl'
              />
              
              {/* Overlay Gradient */}
              <div className='absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60'></div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className='py-16 px-6 lg:px-20 border-t border-gray-800'>
        <div className='max-w-6xl mx-auto'>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8 text-center'>
            <div className='group p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300'>
              <div className='text-4xl lg:text-5xl font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300'>
                250,000+
              </div>
              <div className='text-gray-300 text-lg font-medium'>Student Members</div>
            </div>
            
            <div className='group p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300'>
              <div className='text-4xl lg:text-5xl font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300'>
                1,000+
              </div>
              <div className='text-gray-300 text-lg font-medium'>Onboarded Companies</div>
            </div>
            
            <div className='group p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300'>
              <div className='text-4xl lg:text-5xl font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300'>
                120,000+
              </div>
              <div className='text-gray-300 text-lg font-medium'>Connections Made</div>
            </div>
          </div>
        </div>
      </div>

      {/* Companies Section */}
      <div className='py-16 px-6 lg:px-20 border-t border-gray-800'>
        <div className='max-w-6xl mx-auto'>
          {/* Header */}
          <div className='text-center mb-12'>
            <div className='inline-flex items-center gap-3 bg-white/5 backdrop-blur-sm px-6 py-3 rounded-full border border-white/10 mb-6'>
              <svg className='w-5 h-5 text-white' fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span className='text-white font-medium'>Trusted by Industry Leaders</span>
            </div>
            
            <h2 className='text-3xl lg:text-4xl font-bold text-white mb-4'>
              1000+ leading companies hire through Job Mela
            </h2>
            <p className='text-xl text-gray-300 max-w-2xl mx-auto'>
              Get an opportunity to learn from industry leaders and work with top organizations worldwide.
            </p>
          </div>

          {/* Company Logos Grid */}
         <div className='grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-items-center'>
  {[image, image1, image2, image3, image4, image5, image6, image7,image9,image10,image11,image12].map((item, index) => (
    <div 
      key={index}
      className='group p-6 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 w-full max-w-40 h-28 flex items-center justify-center'
    >
      <img
        src={item}
        alt={`Logo ${index + 1}`}
        className='w-28 h-16 object-contain group-hover:scale-110 transition-transform duration-300'
      />
    </div>
  ))}
</div>

        </div>
      </div>
    </div>
  );
};

export default Home;
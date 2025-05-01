import React, { useRef } from 'react';

function ProjectCard({ name, info, language, image, video, link, className }) {
  const videoRef = useRef(null);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.error("Video play failed:", error);
      });
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div 
      className='min-w-[360px] h-[320px] md:min-w-[500px] bg-gray-800 flex flex-col shadow-lg rounded-[10px] md:h-[350px] p-2 group hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-500 ease-in-out hover:-translate-y-2'
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <a className='w-full h-full flex flex-col' target='_blank' href={link} rel="noopener noreferrer">
        {/* Media container with hover zoom effect */}
        <div className='w-full bg-white h-[180px] md:h-[230px] rounded-[10px] overflow-hidden relative'>
          {/* Gradient overlay */}
          <div className='absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 flex items-end p-4'>
            <span className='text-white font-medium text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-500'>
              View Project →
            </span>
          </div>
          
          {video ? (
            <video 
              ref={videoRef}
              className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out' 
              loop 
              muted 
              playsInline
              poster={image}
            >
              <source src={video} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          ) : (
            <img 
              className='w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 ease-in-out' 
              src={image} 
              alt='Project' 
            />
          )}
        </div>

        {/* Text content */}
        <div className='pl-2 pt-3 flex flex-col items-start gap-y-2 flex-grow'>
          <div className='flex flex-col gap-y-[5px] group-hover:translate-x-1 transition-transform duration-300'>
            <h5 className='text-purple-400 font-semibold tracking-wide text-[13.8px] group-hover:text-white transition-colors duration-300'>
              {name}
            </h5>
            <p className='text-gray-400 text-[12px] font-medium tracking-wide group-hover:text-gray-300 transition-colors duration-300'>
              {info}
            </p>
          </div>
          <div className='flex items-center gap-x-2 mt-auto mb-1 group-hover:translate-x-1 transition-transform duration-300'>
            <div className={`w-[8px] h-[8px] ${className} rounded-full group-hover:scale-125 transition-transform duration-300`}></div>
            <p className='text-white text-[14px] group-hover:text-purple-400 transition-colors duration-300'>
              {language}
            </p>
          </div>
        </div>
      </a>
    </div>
  );
}

export default ProjectCard;
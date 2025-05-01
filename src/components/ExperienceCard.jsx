import classNames from 'classnames'
import React from 'react'

function ExperienceCard({ color, companyname, companylogo, role, links1, duration, points }) {
  const listClass = classNames(
    "text-[15.5px] text-[var(--white-primary)] font-medium tracking-wide group-hover:text-white transition-colors duration-300"
  )
  
  return (
    <a 
      href={links1} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="block w-full group" // Added group class here
    >
      <div className='relative h-fit pb-4 md:pb-0 md:h-[630px] lg:h-[664px] xl:h-[630px] bg-[var(--black-primary)] rounded-[10px] overflow-hidden border-[1px] border-[#808080] transition-all duration-300 group-hover:border-[var(--white-primary)] group-hover:scale-[1.02]'>
        <div 
          style={{ backgroundColor: color }} 
          className={`h-[170px] group-hover:h-[180px] transition-all duration-300`}
        >
        </div>
        
        <div className='absolute top-7 left-[32%] sm:left-[38%] md:left-[31%] flex flex-col items-center gap-y-7 justify-between'>
          <h3 className='text-[22px] font-bold text-[#fff] group-hover:scale-105 transition-transform duration-300'>{companyname}</h3>
          <div 
            style={{ 
              boxShadow: "rgba(0, 0, 0, 0.16) 0px 10px 36px 0px, rgba(0, 0, 0, 0.06) 0px 0px 0px 1px",
              backgroundColor: color 
            }} 
            className="rounded-[50%] p-4 group-hover:scale-110 transition-transform duration-300"
          >
            {companylogo}
          </div>
        </div>

        <div className='flex flex-col gap-y-3 mt-20 bg-[var(--black-primary)] px-2 pb-2 group-hover:px-4 transition-all duration-300'>
          <div className='flex flex-col items-center'>
            <h2 className='text-[24px] font-bold text-[var(--white-secondary)] group-hover:text-[var(--white-primary)] transition-colors duration-300 text-center'>{role}</h2>
            <h6 className='text-[16px] text-[var(--white-secondary)] font-semibold group-hover:text-[var(--white-primary)] transition-colors duration-300'>{duration}</h6>
          </div>
          
          <div className='group-hover:scale-[1.02] transition-transform duration-300'>
            <ol className='list-disc pl-8 px-2'>
              {points?.map((point) => (
                <React.Fragment key={point.key}>
                  <li className={listClass}>{point.text}</li>
                  &nbsp;
                </React.Fragment>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </a>
  )
}

export default ExperienceCard
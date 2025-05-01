import React from 'react'
import { GiStarShuriken } from "react-icons/gi"
import { DiCodeigniter } from "react-icons/di";

function Separator() {
  return (
    <div 
      style={{ background: "linear-gradient(to right, #B16CEA 1%, #FF5E69 71%, #FF8A56 91%, #FFA84B 100%)" }} 
      className='h-[60px] sm:h-[70px] group hover:h-[65px] sm:hover:h-[75px] transition-all duration-300 ease-in-out'
    >
      <div className='bg-[var(--white-secondary)] h-[50px] sm:h-[60px] w-[100%] relative -rotate-[2deg] sm:-rotate-[1.5deg] flex items-center gap-x-5 overflow-x-hidden justify-center hover:gap-x-6 transition-all duration-500'>
        {[...Array(4)].map((_, i) => (
          <React.Fragment key={i}>
            <GiStarShuriken
              className='min-w-[30px] h-[30px] fill-[#FF5E69] hover:fill-[#B16CEA] hover:scale-110 hover:rotate-[360deg] transition-all duration-300'
            />
            <h6 className='font-bold text-[16.4px] text-[var(--black-secondary)] hover:text-[#FF5E69] hover:scale-105 transition-all duration-300'>
              Develop
            </h6>
            
            <GiStarShuriken
              className='min-w-[30px] h-[30px] fill-[#FF5E69] hover:fill-[#FF8A56] hover:scale-110 hover:rotate-[360deg] transition-all duration-300'
            />
            <h6 className='font-bold text-[16.4px] text-[var(--black-secondary)] hover:text-[#FF8A56] hover:scale-105 transition-all duration-300'>
              Discover
            </h6>
            
            <GiStarShuriken
              className='min-w-[30px] h-[30px] fill-[#FF5E69] hover:fill-[#FFA84B] hover:scale-110 hover:rotate-[360deg] transition-all duration-300'
            />
            <h6 className='font-bold text-[16.4px] text-[var(--black-secondary)] hover:text-[#FFA84B] hover:scale-105 transition-all duration-300'>
              Achieve
            </h6>
          </React.Fragment>
        ))}
        <DiCodeigniter  
          className='min-w-[30px] h-[30px] fill-[#FF5E69] hover:fill-[#B16CEA] hover:scale-125 hover:rotate-[360deg] transition-all duration-500'
        />
      </div>
    </div>
  )
}

export default Separator
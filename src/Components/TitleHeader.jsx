import React from 'react'
 
const TitleHeader = ({title, subtitle, icon}) => {
  return (
    <div className='flex flex-col items-center gap-5'>
      {subtitle && (
        <div className='hero-badge flex items-center gap-2'>
          {icon && (
            <span className='flex items-center justify-center'>{icon}</span>
          )}
          <p className='text-white-50'>{subtitle}</p>
        </div>
      )}
      <div className='font-semibold md:text-5xl text-3xl text-center'>{title}</div> 
    </div>
  )
}
export default TitleHeader;

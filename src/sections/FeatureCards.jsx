import React from 'react'
import { abilities } from '../constants/index.js'

const FeatureCards = () => {
  return (
    <div className='w-full padding-x-lg my-20'>
      <div className='mx-auto grid-3-cols'>
        {abilities.map(({imgPath, title, desc}) => (
          <div key={title} className='card-border rounded-xl p-8 flex flex-col gap-4'>
            <div className='size-14 flex items-center justify-center'>
              <img src={imgPath} alt={title} className='w-full h-full object-contain' />
            </div>
            <h3 className='text-white text-2xl font-semibold'>{title}</h3>
            <p className='text-white-50 text-lg font-medium'>{desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FeatureCards

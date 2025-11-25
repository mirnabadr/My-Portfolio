import React from 'react'
import { words } from '../constants'
import Button from '../Components/Button'
import HeroExperience from '../Components/HeroModels/HeroExperience'
import AnimatedCounter from '../Components/AnimatedCounter'
import {useGSAP} from '@gsap/react'
import { gsap } from 'gsap'


const Hero = () => {
  useGSAP(() => {
    gsap.fromTo('.hero-text h1', {
      opacity: 0,
      y: 50,
    }, {
      opacity: 1,
      y: 0,
      stagger: 0.2,
      duration: 1,
      ease: 'power2.inOut',
    })
     
  })
  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="absolute top-0 left-0 z-0 opacity-30">
        <img src="/images/bg.png" alt="background" className="w-full h-full object-cover" />
      </div>
      <div className="hero-layout">
        {/* {left : hero-content} */}
        <header className="flex flex-col justify-center xl:w-1/2 w-full xl:pl-20 md:px-10 lg:px-20 px-4 sm:px-5 mt-responsive relative z-20">
          <div className="flex flex-col gap-5 sm:gap-6 md:gap-7 xl:max-w-[90%]">
            <div className="hero-text">
              <h1>Shaping 
                {words.map((word, index) => (
                  <span key={index} className="slide">
                    <span className="wrapper">
                        {words.map((word, index) => (
                            <span key={index} className="flex items-center md:gap-3 gap-1 pb-2">
                                <img src={word.imgPath} 
                                alt={word.text} 
                                className="xl:size-12 md:size-10 size-7 md:p-2 p-1 rounded-full bg-white-50" /> 
                               <span>{word.text}</span>
                            </span>
                        ))}
                    </span>
                  </span>
                ))}
              </h1>
              <h1>into my Projects </h1>
              <h1> that deliver Results and make difference</h1>
            </div>
            <p className="text-white-50 md:text-xl text-sm sm:text-base md:text-lg relative z-10 pointer-events-none leading-relaxed">
              Hi, I'm Mirna, AI-driven full stack developer, specializing in building smart web applications and scalable solutions.
            </p>
            <div className="mt-2 sm:mt-4">
              <Button
                className="md:w-80 md:h-16 w-full sm:w-60 h-12 text-sm sm:text-base"
                id="button"
                text="Discover My Work" />
            </div>
          </div>
        </header>
        {/* {right : hero-image} */}
        <figure className="xl:w-1/2 w-full flex items-center justify-center xl:justify-end xl:pr-10 relative z-10 h-full"> 
          <div className="hero-3d-layout w-full h-full">
            <HeroExperience />
          </div>
        </figure>
      </div>
      <AnimatedCounter />
    </section>
  )
}

export default Hero

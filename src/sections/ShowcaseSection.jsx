import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect } from 'react';
 

gsap.registerPlugin(ScrollTrigger);
const ShowcaseSection = () => {
    const sectionRef = useRef(null);
    const project1Ref = useRef(null);
    const project2Ref = useRef(null);
    const project3Ref = useRef(null);

useGSAP(() => {

const projects = [project1Ref.current, project2Ref.current, project3Ref.current] ;

projects.forEach((card, index) => {
    gsap.fromTo(card, {
        opacity: 0,
        y: 50,
    }, {
        opacity: 1,
        y: 0,
        duration: 1,
       delay: (index + 1) * 0.3,
       scrollTrigger: {
        trigger: card,
        start: 'top bottom-=100px',
        
       },
    });
 });
});


useGSAP(() => {
    gsap.fromTo(sectionRef.current, 
        { opacity: 0 },
         { opacity: 1, duration: 1.5 }) 
    } , []);
      
   
   
   

  return (
    <section id="work"  ref={sectionRef} className="app-showcase">
      <div className="w-full">
        <div className="showcaselayout">
          {/* {left : showcase-content - One big card} */}
          <div ref={project1Ref} className="first-project-wrapper">
            <div className="image-wrapper">
              <img src="/images/saasapp.png" alt="AI-Powered SaaS Application learning platform" />
            </div>
            <div className="text-content">
              <h2>AI-Powered SaaS Application learning platform</h2>
              <p className="text-white-50 md:text-xl text-lg">A modern, full-stack SaaS platform that revolutionizes education through AI-powered voice companions, enabling personalized learning experiences across multiple subjects.</p>
            </div>
          </div>
          {/* {right : showcase-image - Two small cards stacked} */}
          <div ref={project2Ref} className="project-list-wrapper">
            <div className="project">
              <div className="image-wrapper bg-[#ffefdb]">
                <img src="/images/MarketPulse.png" alt="Full Stack Finance Data analytics Dashboard" />
              </div>
              <div className="project-text-content">
                <h2>Full Stack Finance Data analytics Dashboard</h2>
                <p className="text-white-50 md:text-base text-sm">Advanced analytics platform: Real-time financial data, portfolio tools, and e-commerce, built with React, .NET, TypeScript, and secure payments.</p>
              </div>
            </div>
            <div ref={project3Ref} className="project">
              <div className="image-wrapper bg-[#ffe7eb]">
                <img src="/images/Homyz.png" alt="Homyz Real Estate App" />
              </div>
              <div className="project-text-content">
                <h2>Homyz Real Estate App</h2>
                <p className="text-white-50 md:text-base text-sm">Homyz - Modern Real Estate Mobile App built with React Native, Expo, and TypeScript.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShowcaseSection;

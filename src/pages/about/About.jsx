import React from 'react';
import Header from '../../components/Header';
import aboutBgImage from "../../assets/about.png"; 
import OurStory from './OurStory';
import SophisticatedProcess from './SophisticatedProcess';
import Reservation from '../../components/Reservation';
import Footer from '../../components/Footer';


export default function AboutHero() {
  return (
    <>
    <section 
      className="relative min-h-screen lg:h-screen w-full flex flex-col justify-start bg-cover bg-center overflow-hidden antialiased selection:bg-white selection:text-black pb-6 lg:pb-0"
      style={{ 
        backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.55)), url('${aboutBgImage}')` 
      }}
    >
      <div className="w-full z-30">
        <Header />
      </div>

      <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 mt-auto mb-auto pt-20 lg:pt-0 z-10 text-white flex flex-col items-center justify-center text-center">
        <div className="max-w-4xl space-y-2 sm:space-y-6">
          
          <h1 className="text-start font-serif text-5xl sm:text-7xl md:text-8xl lg:text-[100px] xl:text-[110px] leading-[1.1] tracking-tight font-normal text-white">
            Who We Are
          </h1>
          
          <p className="text-start font-serif text-base sm:text-lg md:text-xl lg:text-2xl font-light text-white/90 tracking-wide max-w-2xl mx-auto leading-relaxed">
            The most important thing for us is to give you the comfortable dining experience
          </p>
          
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black/60 via-black/20 to-transparent pointer-events-none z-0" />
    </section>
    <OurStory/>
    <SophisticatedProcess/>
    <Reservation/>
    <Footer/>
    </>
  );
}
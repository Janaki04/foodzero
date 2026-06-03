import React from 'react';
import Header from '../../components/Header';
import image from "../../assets/Menuhero.png"
import Footer from '../../components/Footer';
import Reservation from '../../components/Reservation';
import MenuList from './MenuList';

export default function Menu() {
  return (
    <>
    <section 
      className="relative h-screen min-h-[600px] w-full flex flex-col justify-between bg-cover bg-center overflow-hidden antialiased selection:bg-white selection:text-black"
     style={{ 
        backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.6)), url('${image}')` 
      }}
    >
      <div className="w-full z-30">
        <Header />
      </div>

      <div className="absolute inset-0 flex items-center z-10 pointer-events-none">
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 text-white pointer-events-auto">
          <div className="max-w-4xl space-y-4 sm:space-y-6 md:space-y-7">
            
            <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-[96px] xl:text-[110px] leading-[1.05] tracking-tight font-normal text-left">
              View Our <br />
              New Menu
            </h1>

            <p className="font-serif text-sm sm:text-lg md:text-xl lg:text-2xl font-light text-white/95 tracking-wide max-w-xl text-left">
              The freshest ingredients for you every day
            </p>

          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-44 bg-gradient-to-t from-black/50 via-black/20 to-transparent pointer-events-none z-20" />
    </section>
    <MenuList/>
    <Reservation/>
    <Footer/>
    </>
  );
}
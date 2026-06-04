import React from 'react';
import Header from '../../components/Header';
import contactBgImage from "../../assets/contact.png"; 
import ContactDetails from './ContactDetails';
import ReservationForm from './ReservationForm';
import Footer from '../../components/Footer';


export default function ContactHero() {
  return (
    <>
    <section 
      className="font-serif relative min-h-screen lg:h-screen w-full flex flex-col justify-between bg-cover bg-center overflow-hidden antialiased selection:bg-white selection:text-black pb-16 lg:pb-0"
      style={{ 
        backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.55)), url('${contactBgImage}')` 
      }}
    >
      <div className="w-full z-30">
        <Header />
      </div>

      <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 my-auto pt-24 lg:pt-0 z-10 text-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-end">
          
          <div className="lg:col-span-7 space-y-4 sm:space-y-6">
            <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-[100px] xl:text-[110px] leading-[1.05] tracking-tight font-normal text-left">
              Get in Touch
            </h1>
            <p className="font-serif text-sm sm:text-lg md:text-xl lg:text-2xl font-light text-white/90 tracking-wide text-left max-w-xl">
              The freshest ingredients for you every day
            </p>
          </div>

          <div className="lg:col-span-5 space-y-6 lg:pl-6 w-full font-serif">
            <div className="flex justify-between items-baseline font-medium tracking-wide">
              <h3 className="text-xl sm:text-2xl md:text-3xl">Open Time</h3>
              <span className="text-sm sm:text-base opacity-90 font-serif tracking-wide">Sunday - Friday</span>
            </div>

            <div className="w-full border-b border-dotted border-white/40 pt-1" />

            <div className="grid grid-cols-3 gap-4 pt-2 font-serif">
              <div className="space-y-1 text-left">
                <span className="block text-xs sm:text-sm font-serif opacity-70 tracking-wide">Brunch</span>
                <span className="block text-sm sm:text-base font-medium whitespace-nowrap">11:00-12:00</span>
              </div>
              <div className="space-y-1 text-left">
                <span className="block text-xs sm:text-sm font-serif opacity-70 tracking-wide">Lunch</span>
                <span className="block text-sm sm:text-base font-medium whitespace-nowrap">13:00-17:00</span>
              </div>
              <div className="space-y-1 text-left">
                <span className="block text-xs sm:text-sm font-serif opacity-70 tracking-wide">Dinner</span>
                <span className="block text-sm sm:text-base font-medium whitespace-nowrap">18:00-20:00</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/50 via-black/10 to-transparent pointer-events-none z-0" />
    </section>
    <ContactDetails/>
    <ReservationForm/>
    <Footer/>
    </>
  );
}
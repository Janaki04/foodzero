import React from 'react';
import videoThumb from "../../assets/about(4).png";
import sliceImg from "../../assets/about(5).png";
import pickledImg from "../../assets/about(6).png";
import bakeImg from "../../assets/about(7).png";
import rosemaryVector from "../../assets/rosemary.png";
import rosemaryVector1 from "../../assets/rosemary (1).png";


export default function SophisticatedProcess() {
  return (
    <div className="w-full bg-white text-[#233000] font-serif antialiased selection:bg-[#233000] selection:text-white">

      <section 
        className="relative h-[45vh] sm:h-[55vh] md:h-[65vh] w-full flex flex-col items-center justify-center bg-cover bg-center text-white text-center px-4"
        style={{ 
          backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.45)), url('${videoThumb}')` 
        }}
      >
        <div className="max-w-2xl space-y-3 sm:space-y-4 z-10">
          <h2 className="text-3xl sm:text-5xl md:text-[56px] font-normal tracking-wide leading-tight">
            It looks delicious
          </h2>
          <p className="font-serif text-xs sm:text-sm md:text-base opacity-90 max-w-md mx-auto tracking-wide">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
          
          <div className="pt-4 flex justify-center">
            <button 
              type="button" 
              aria-label="Play video overview"
              className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border border-white/80 flex items-center justify-center bg-transparent backdrop-blur-[2px] transition-all duration-300 hover:scale-110 hover:bg-white/10 active:scale-95 group focus:outline-none"
            >
              <svg 
                className="w-4 h-4 sm:w-5 sm:h-5 text-white fill-current translate-x-[2px] transition-transform duration-300 group-hover:scale-105" 
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      <section className="relative py-20 sm:py-28 lg:py-36 px-6 sm:px-12 lg:px-16 max-w-6xl mx-auto overflow-visible">
        
        <div className="absolute top-10 right-0 w-44 sm:w-64 lg:w-80 pointer-events-none select-none opacity-20 md:opacity-100 z-0">
          <img src={rosemaryVector} alt="Rosemary branch line art" className="w-full h-full object-contain" />
        </div>

        <div className="text-center mb-16 md:mb-28 relative z-10">
          <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-normal tracking-tight text-neutral-900">
            Sophisticated Process
          </h2>
        </div>

        <div className="space-y-24 md:space-y-0 relative z-10">
        
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-6 flex justify-start">
              <div className="w-full md:w-[460px] aspect-[4/3] overflow-hidden bg-neutral-50 shadow-sm">
                <img src={sliceImg} alt="Slicing premium raw steak" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="md:col-span-6 text-left md:pl-6 space-y-3">
              <h3 className="text-3xl sm:text-4xl lg:text-[44px] font-normal text-neutral-900 leading-none">
                01.Slice
              </h3>
              <p className="font-serif text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-md">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibust imperdiet. Turpis egestas ultricies purus auctor tincidunt lacus nunc. Convallis pellentesque quis fringilla sagittis. Egestas in risus sit nunc nunc, arcu donec nam etiam.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center md:mt-20 lg:mt-12">
            <div className="md:col-span-6 text-left md:pr-12 space-y-3 order-2 md:order-1 md:text-right flex flex-col md:items-end">
              <h3 className="text-3xl sm:text-4xl lg:text-[44px] font-normal text-neutral-900 leading-none">
                02.Pickled
              </h3>
              <p className="font-serif text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-md md:text-right">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibust imperdiet.
              </p>
            </div>
            
            <div className="md:col-span-6 flex justify-start md:justify-end order-1 md:order-2 md:pt-16 lg:pt-24">
              <div className="w-full md:w-[400px] aspect-[4/3] overflow-hidden bg-neutral-50 shadow-sm">
                <img src={pickledImg} alt="Steak seasoning with dynamic herbs and salt" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

    
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-end md:mt-[-40px] lg:mt-[-80px]">
            <div className="md:col-span-6 text-left space-y-4 md:pb-6">
              <div className="space-y-2">
                <h3 className="text-3xl sm:text-4xl lg:text-[44px] font-normal text-neutral-900 leading-none">
                  03.Bake
                </h3>
                <p className="font-serif text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-sm">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibust imperdiet.
                </p>
              </div>
              <div className="w-full md:w-[420px] aspect-[4/3] overflow-hidden bg-neutral-50 shadow-sm">
                <img src={bakeImg} alt="Grilling premium steak over a live open fire pit" className="w-full h-full object-cover" />
              </div>
            </div>
            
            <div className="hidden md:block md:col-span-6" />
          </div>

        </div>

        <div className="absolute -bottom-16 left-0 w-36 sm:w-48 pointer-events-none select-none opacity-20 md:opacity-100 z-0">
          <img src={rosemaryVector1} alt="Rosemary accent line art" className="w-full h-full object-contain rotate-180" />
        </div>

      </section>
    </div>
  );
}
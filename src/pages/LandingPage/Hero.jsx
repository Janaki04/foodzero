import React from 'react';
import Header from '../../components/Header';
import image from "../../assets/Image.png";
import image1 from "../../assets/Image (1).png";
import image2 from "../../assets/Image (2).png";
import spice1 from "../../assets/spices1.png";
import spice2 from "../../assets/spices2.png";
import spice3 from "../../assets/spices3.png";

export default function Hero() {
  const images = {
    steak: image,
    spice1: spice1,
    spice2: spice2,
    spice3: spice3,
    soup: image1,
    shakers: image2
  };

  return (
    <div className="min-h-screen bg-[#233000] text-white font-serif antialiased selection:bg-white selection:text-[#233002] pb-32">
      <Header />
      <main className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 pt-10 lg:pt-15">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-start relative">
          
          <div className="lg:col-span-7 z-20 space-y-6 lg:pr-4">
            <h1 className="text-start font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[84px] xl:text-[96px] leading-[1.05] font-normal tracking-tight max-w-3xl">
              Healthy Eating <br className="hidden md:inline" />
              is important <br className="hidden md:inline" />
              part of lifestyle
            </h1>
            
            <div className="space-y-12 max-w-sm pt-4">
              <p className="text-start text-white/70 font-light text-xs sm:text-sm md:text-base leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Neque congue arcu
              </p>
              
              <div className="flex flex-col items-start space-y-4 pt-2">
                <span className="font-serif text-sm tracking-widest uppercase rotate-90 origin-left translate-x-3 whitespace-nowrap opacity-80">
                  Scroll
                </span>
                <div className="w-[1px] h-32 border-l border-dashed border-white/40 ml-3"></div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative mt-12 lg:mt-0 w-full flex flex-col items-center lg:items-end">
            {/* Main Plate Image */}
            <div className="w-full max-w-md lg:max-w-full aspect-[11/12] overflow-hidden">
              <img 
                src={images.steak} 
                alt="Premium grilled steak setup" 
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute -bottom-12 left-1/2 lg:left-0 transform -translate-x-1/2 lg:-translate-x-1/3 flex space-x-3 md:space-x-4 z-30">
              {[images.spice1, images.spice2, images.spice3].map((src, index) => (
                <div 
                  key={index} 
                  className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-[6px] border-[#233002] bg-[#233002]"
                >
                  <img 
                    src={src} 
                    alt={`Ingredient extract ${index + 1}`} 
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>

      <section className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 mt-26 lg:mt-32 grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8 items-start">
        
        <div className="md:col-span-6 space-y-8 flex flex-col">
          <div className="w-full aspect-[4/3] overflow-hidden">
            <img 
              src={images.soup} 
              alt="Cream seafood soup" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-4 max-w-md">
            <h2 className="text-start font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight">
              Start to plan <br /> your diet today
            </h2>
            <p className="text-start text-white/70 font-light text-xs sm:text-sm md:text-base leading-relaxed max-w-xs">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Neque congue arcu
            </p>
          </div>
        </div>

        <div className="md:col-span-6 flex flex-col md:pt-16 space-y-12 md:space-y-0 md:justify-between h-full min-h-[500px] lg:min-h-[600px]">
          
          <div className="max-w-xs md:self-end w-full md:pl-8">
            <p className="text-start text-white/70 font-light text-xs sm:text-sm md:text-base leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur <br className="hidden lg:inline" />
              adipiscing elit. Neque congue arcu
            </p>
          </div>

          <div className="w-full max-w-xs sm:max-w-sm md:max-w-[260px] lg:max-w-[320px] aspect-[2/3] overflow-hidden self-center md:self-end">
            <img 
              src={images.shakers} 
              alt="Crystal pepper mills" 
              className="w-full h-full object-cover"
            />
          </div>

        </div>
      </section>
    </div>
  );
}
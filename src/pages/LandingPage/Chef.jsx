import React from 'react';
import leaf from "../../assets/Leaf.png"
import leaf1 from "../../assets/Leaf (1).png"
import image from "../../assets/Image (5).png"
import fish from "../../assets/Icon_fish.png"
import carrot from "../../assets/Icon_carrot.png"
import lemon from "../../assets/Icon_lemon.png"

export default function Chef() {
  return (
    <div className="w-full font-serif antialiased text-[#233002]">
      
      <section className="bg-[#EBF0E4] pt-16 pb-20 lg:py-24 px-6 sm:px-12 lg:px-16 overflow-hidden relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          <div className="lg:col-span-6 relative flex justify-center lg:justify-start w-full">
            <div className="absolute -top-10 -left-6 w-36 h-36 opacity-40 select-none hidden sm:block">
            <img   src={leaf}/>
            </div>

            <div className="relative z-10 w-full max-w-md lg:max-w-full aspect-[4/3] sm:aspect-[1.2/1]">
              <img 
                src={image} 
                alt="Professional master chef plating a fresh salmon dish" 
                className="w-full h-full object-cover rounded-sm shadow-xl mix-blend-multiply"
              />
            </div>
          </div>

          <div className="lg:col-span-6 self-start space-y-6 lg:pl-12 relative">
            <h2 className="text-[#000] text-start font-serif text-5xl sm:text-6xl lg:text-7xl font-normal tracking-tight leading-[1.1]">
              Excellent <br /> cook
            </h2>
            <div className="space-y-4 max-w-xl text-[#233002]/80 font-light text-sm md:text-base leading-relaxed">
              <p className='text-start'>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet. Turpis egestas ultricies purus auctor tincidunt lacus nunc.
              </p>
            </div>

            <div className="absolute -bottom-22 right-14 w-44 h-44 opacity-30 select-none hidden lg:block">
            <img src={leaf1}/>

            </div>
          </div>

        </div>
      </section>

      <section className="bg-white py-24 px-6 sm:px-12 lg:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 lg:gap-12 text-center">
          
          <div className="flex flex-col items-center space-y-5 group">
            <div className="w-28 h-28 rounded-full bg-[#EBF1E4] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <img className="h-12 w-12" src={fish}/>
            </div>
            <h3 className="font-serif text-2xl font-normal tracking-wide">
              Premium Quality
            </h3>
            <p className="text-[#233002]/60 font-light text-sm max-w-xs leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Neque congue arcu
            </p>
          </div>

          <div className="flex flex-col items-center space-y-5 group">
            <div className="w-28 h-28 rounded-full bg-[#EBF1E4] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
           <img className="h-12 w-12" src={carrot}/>
            </div>
            <h3 className="font-serif text-2xl font-normal tracking-wide">
              Seasonal Vegetables
            </h3>
            <p className="text-[#233002]/60 font-light text-sm max-w-xs leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Neque congue arcu
            </p>
          </div>

          <div className="flex flex-col items-center space-y-5 group">
            <div className="w-28 h-28 rounded-full bg-[#EBF1E4] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
             <img className="h-12 w-12" src={lemon}/>
            </div>
            <h3 className="font-serif text-2xl font-normal tracking-wide">
              Fresh Fruit
            </h3>
            <p className="text-[#233002]/60 font-light text-sm max-w-xs leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Neque congue arcu
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}
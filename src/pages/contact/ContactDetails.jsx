import React from 'react';
// Replace these template imports with your actual local file paths
import tableImage from "../../assets/contact(1).png";
import venueImage from "../../assets/contact(2).png";
import mint from "../../assets/Orange.png"


export default function ContactDetails() {
  return (
    <section className="bg-white text-[#233000] font-serif antialiased overflow-hidden py-16 sm:py-24 px-6 sm:px-12 lg:px-16">
      <div className="max-w-6xl mx-auto relative">
      
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          
          <div className="md:col-span-6 relative flex justify-start">
            <div className="relative w-full sm:w-[85%] md:w-[440px] aspect-[4/3] overflow-hidden bg-neutral-50 shadow-sm z-10">
              <img 
                src={tableImage} 
                alt="Elegant restaurant table setup with fresh lemon accents" 
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="absolute -top-12 right-0 md:-right-6 w-36 h-36 md:w-48 md:h-48 pointer-events-none select-none z-0 opacity-20 md:opacity-100">
              <img src={mint}/>
            </div>
          </div>

          <div className="md:col-span-6 text-left space-y-2 md:pl-6">
            <p className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-normal leading-relaxed text-neutral-900 max-w-md">
              We can be contacted via <br />
              email <a href="mailto:info@foodzero.com" className="text-[#b1c341] hover:text-[#9bb12e] transition-colors font-medium">info@foodzero.com</a> <br />
              or telephone on <a href="tel:+86852346000" className="text-[#b1c341] hover:text-[#9bb12e] transition-colors font-medium">+86 852 346 000</a>
            </p>
          </div>
        </div>

  
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center mt-16 md:mt-4 lg:mt-[-20px]">
          
          <div className="md:col-span-7 space-y-6 md:pr-8 order-2 md:order-1 text-left">
            <p className="text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-normal leading-relaxed text-neutral-900 max-w-xl">
              We are located in 1959 Sepulveda Blvd. Culver City, CA, 90230
            </p>
            
            <div className="pt-2">
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-block border border-neutral-900 px-8 py-3.5 text-xs sm:text-sm tracking-[0.2em] font-serif font-medium uppercase transition-all duration-300 hover:bg-[#233000] hover:text-white hover:border-[#233000]"
              >
                View in maps
              </a>
            </div>
          </div>

          <div className="md:col-span-5 flex justify-end order-1 md:order-2 relative z-10">
            <div className="w-full md:w-[396px] aspect-[4/5] overflow-hidden bg-neutral-50 shadow-sm">
              <img 
                src={venueImage} 
                alt="FoodZero architectural greenhouse glass pavilion dining room exterior" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
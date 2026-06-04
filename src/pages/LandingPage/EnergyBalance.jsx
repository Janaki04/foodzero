import React, { useState } from 'react';
import image from "../../assets/review(1).png"
import image1 from "../../assets/review(2).png"
import image2 from "../../assets/review(3).png"
import { useNavigate } from 'react-router-dom';

export default function EnergyBalance() {
  const navigate=useNavigate()

  const [currentSlide, setCurrentSlide] = useState(2);
  const totalSlides = 3;

  const categories = [
    {
      id: 1,
      name: "Starters",
      image: image,
      link: "#starters"
    },
    {
      id: 2,
      name: "Mains",
      image: image1,
      link: "#mains"
    },
    {
      id: 3,
      name: "Soups",
      image: image2,
      link: "#soups"
    }
  ];

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev > 1 ? prev - 1 : totalSlides));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev < totalSlides ? prev + 1 : 1));
  };

  return (
    <section className="bg-white text-[#233002] py-24 px-6 sm:px-12 lg:px-16 font-serif antialiased">
      <div className="max-w-7xl mx-auto space-y-24 md:space-y-32">
        
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="text-[#000] font-serif text-5xl sm:text-6xl lg:text-7xl font-normal tracking-tight leading-tight">
            Calories Energy <br /> Balance
          </h2>
          <p className="text-[#233002]/60 font-light text-sm md:text-base leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((category) => (
            <a 
              href={category.link} 
              key={category.id} 
              className="group relative aspect-[3/4] w-full overflow-hidden bg-gray-100 shadow-md block"
            >
              <img 
                src={category.image} 
                alt={`${category.name} selection menu category`} 
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent"></div>

              <div className="absolute inset-x-0 top-0 p-8 flex justify-between items-center text-white">
                <h3 className="text-[#000] font-serif text-xl md:text-2xl font-normal tracking-wide group-hover:translate-x-1 transition-transform duration-300">
                  {category.name}
                </h3>
                
                      <div  onClick={()=>navigate("/menu")} className="transform transition-transform duration-300 group-hover:translate-x-2 text-black">
                          <svg
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                              strokeWidth={1.5}
                              stroke="currentColor"
                              className="w-6 h-6 md:w-7 md:h-7"
                          >
                              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                          </svg>
                      </div>
              </div>
            </a>
          ))}
        </div>

        <div className="max-w-5xl mx-auto relative pt-12">
          
          <div className="absolute right-0 bottom-12 md:bottom-0 text-[#EBF1E4] font-serif text-[180px] md:text-[260px] leading-none pointer-events-none select-none font-bold z-0 transform translate-x-4 translate-y-16">
            ”
          </div>

          <div className="relative z-10 space-y-10">
            <blockquote className="text-start font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-normal leading-[1.35] text-[#233002] max-w-4xl tracking-tight">
              “ Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibus imperdiet. Turpis egestas ultricies purus Lorem ipsum dolor sit amet. ”
            </blockquote>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 pt-4 border-transparent">
              
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 rounded-full overflow-hidden bg-gray-200">
                  <img 
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150" 
                    alt="John Doe profile avatar" 
                    className="w-full h-full object-cover" 
                  />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-normal tracking-wide text-[#233002]">
                    John Doe
                  </h4>
                  <p className="text-[#233002]/50 font-light text-xs tracking-wider">
                    Bloger
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-6 self-end sm:self-auto">
                <button 
                  onClick={handlePrev}
                  className="w-10 h-10 flex items-center justify-center border border-[#233002]/20 rounded-full hover:border-[#233002] hover:bg-[#233002]/5 transition-all focus:outline-none"
                  aria-label="Previous slide"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                  </svg>
                </button>

                <span className="font-serif text-base tracking-widest font-normal text-[#233002]">
                  {currentSlide} / {totalSlides}
                </span>

                <button 
                  onClick={handleNext}
                  className="w-10 h-10 flex items-center justify-center border border-[#233002]/20 rounded-full hover:border-[#233002] hover:bg-[#233002]/5 transition-all focus:outline-none"
                  aria-label="Next slide"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
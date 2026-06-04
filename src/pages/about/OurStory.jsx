import React from 'react';
import storyImg from "../../assets/about (1).png";
import managerImg from "../../assets/about (2).png";
import chefImg from "../../assets/about(3).png";
import tomatoVector from "../../assets/Tomato.png"; 

export default function OurStory() {
  return (
    <section className="bg-[#FFF] text-[#233000] font-serif antialiased overflow-hidden py-16 sm:py-24 lg:py-32 px-6 sm:px-12 lg:px-16">
      <div className="max-w-6xl mx-auto space-y-24 md:space-y-40">
    
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center relative">
          
          <div className="md:col-span-5 space-y-4 text-left z-10">
            <h2 className="text-start text-4xl sm:text-5xl lg:text-[64px] font-normal tracking-tight text-neutral-900">
              Our Story
            </h2>
            <p className="text-start font-serif text-sm sm:text-base text-neutral-600 leading-relaxed max-w-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibust imperdiet. Turpis egestas ultricies purus auctor tincidunt lacus nunc.
            </p>
          </div>

          <div className="md:col-span-7 relative flex justify-end w-full">
            <div className="absolute -top-16 left-4 md:-left-12 w-28 h-28 md:w-36 md:h-36 pointer-events-none select-none z-0 opacity-40 md:opacity-100">
              <img src={tomatoVector} alt="Tomato decor sketch" className="w-full h-full object-contain" />
            </div>

            <div className="w-full md:max-w-[500px] aspect-[4/3] overflow-hidden bg-neutral-100 z-10">
              <img 
                src={storyImg} 
                alt="Chefs plating dishes delicately in a commercial kitchen" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-start relative">
          
          <div className="md:col-span-6 space-y-8 md:space-y-16">
            
            <div className="space-y-4 text-left">
              <div className="space-y-1">
                <h3 className="text-start text-3xl sm:text-4xl lg:text-[44px] font-normal text-neutral-900">
                  Restuarant Manager
                </h3>
                <span className="text-start block font-serif text-xs tracking-widest text-neutral-500 uppercase">
                  Carson Hugn
                </span>
              </div>
              
              <div className="w-full md:max-w-[420px] aspect-[3/4] overflow-hidden bg-neutral-100">
                <img 
                  src={managerImg} 
                  alt="Carson Hugn - Restaurant Manager" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="text-left md:pt-12">
              <p className="text-start font-serif text-sm sm:text-base text-neutral-600 leading-relaxed max-w-sm md:ml-auto md:mr-6">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et in sed in pellentesque ornare nunc nisl. Augue habitant accumsan, ut parturient orci ac etiam congue mi.
              </p>
            </div>
          </div>


          <div className="md:col-span-6 space-y-8 md:space-y-24 md:pt-16">
            
            <div className="flex text-left">
              <p className="text-start font-serif text-sm sm:text-base text-neutral-600 leading-relaxed max-w-sm">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et in sed in pellentesque ornare nunc nisl.
              </p>
            </div>

            <div className="space-y-4 text-left md:pl-8">
              <div className="space-y-1">
                <h3 className=" text-start text-3xl sm:text-4xl lg:text-[44px] font-normal text-neutral-900">
                  Executive Chef
                </h3>
                <span className="text-start block font-serif text-xs tracking-widest text-neutral-500 uppercase">
                  Jane Cooper
                </span>
              </div>
              
              <div className="w-full md:max-w-[420px] aspect-[3/4] overflow-hidden bg-neutral-100">
                <img 
                  src={chefImg} 
                  alt="Jane Cooper - Executive Chef cooking over a pan" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
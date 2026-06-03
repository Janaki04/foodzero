import React from 'react';
import image from "../../assets/Image (4).png";

export default function Menu() {
  const menuItems = [
    {
      id: 1,
      title: "Deep Sea Snow White Cod Fillet",
      price: "$20",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
      id: 2,
      title: "Steak With Rosemary Butter",
      price: "$22",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
      id: 3,
      title: "Cucumber Salad",
      price: "$18",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
      id: 4,
      title: "Natural Wine Pairing",
      price: "$90",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    }
  ];

  return (
    <section className="bg-white text-[#000] py-4 pb-20 px-6 sm:px-12 lg:px-10 relative overflow-hidden font-serif">
    
      <img 
        src={image} 
        alt="Decorative Leaves" 
        className="absolute top-0 right-0 w-[45%] max-w-[480px] min-w-[220px] h-auto pointer-events-none z-0 select-none object-contain object-right-top"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="max-w-md space-y-4 mb-16 md:mb-10 pt-8 lg:pt-12">
          <h2 className="text-[#000] text-start font-serif text-5xl sm:text-6xl lg:text-7xl font-normal tracking-tight">
            Our Menu
          </h2>
          <p className="text-start text-[#000]/70 font-light text-sm md:text-base leading-relaxed max-w-xs">
            This is a section of your menu. Give your section a brief description
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-20 gap-y-10 md:gap-y-16">
          {menuItems.map((item) => (
            <div key={item.id} className="group space-y-3 flex flex-col justify-between">
              
              <div className="space-y-2">
                <div className="relative flex items-end justify-between w-full">
                  <h3 className="text-start font-serif text-xl sm:text-3xl md:text-xl font-normal tracking-tight bg-white pr-4 z-10 leading-tight">
                    {item.title}
                  </h3>
                  
                  <div className="absolute bottom-2 left-0 right-0 h-[1px] border-b border-dashed border-[#233002]/30 z-0"></div>
                  
                  <span className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal tracking-tight bg-white pl-4 z-10">
                    {item.price}
                  </span>
                </div>
                
                <p className="text-start text-[#233002]/60 font-light text-xs sm:text-sm md:text-base max-w-sm sm:max-w-md leading-relaxed pt-1">
                  {item.description}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
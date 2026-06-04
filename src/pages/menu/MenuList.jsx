import React from 'react';
import imageStarters from "../../assets/Starter.png"; 
import imageMains from "../../assets/Main.png"; 
import imageDrinks from "../../assets/Drinks.png"; 

export default function MenuList() {
  const menuData = {
    starters: {
      title: "Starters",
      description: "This is a section of your menu. Give your section a brief description.",
      image: imageStarters,
      alt: "Fresh tomato salad starter",
      items: [
        { name: "Grilled Okra and Tomatoes", price: "$20", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
        { name: "Cucumber Salad", price: "$18", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
        { name: "Basil Pancakes", price: "$12", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
      ]
    },
    mains: {
      title: "Mains",
      description: "This is a section of your menu. Give your section a brief description.",
      image: imageMains,
      alt: "Steak with rosemary butter main dish",
      items: [
        { name: "Deep Sea Snow White Cod Fillet", price: "$20", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
        { name: "Steak With Rosemary Butter", price: "$22", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
        { name: "Steaks with Grilled Kimchi", price: "$20", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
      ]
    },
    pastries: {
      title: "Pastries & Drinks",
      description: "This is a section of your menu. Give your section a brief description.",
      image: imageDrinks,
      alt: "Gourmet mixed cocktails pairing",
      items: [
        { name: "Wine Pairing", price: "$158", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
        { name: "Natural Wine Pairing", price: "$168", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
        { name: "Whisky Flyer", price: "$90", desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
      ]
    }
  };

  return (
    <div className="bg-white text-[#233000] font-serif antialiased selection:bg-[#233000] selection:text-white py-20 px-6 sm:px-12 lg:px-16 space-y-32">

      <section className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-4xl sm:text-5xl font-normal tracking-wide text-neutral-900">{menuData.starters.title}</h2>
          <p className="text-xs sm:text-sm text-neutral-500 font-serif italic tracking-wide">{menuData.starters.description}</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="w-full aspect-square overflow-hidden bg-neutral-100 shadow-sm">
            <img src={menuData.starters.image} alt={menuData.starters.alt} className="w-full h-full object-cover" />
          </div>
          <div className="space-y-10">
            {menuData.starters.items.map((item, idx) => (
              <MenuItem key={idx} name={item.name} price={item.price} desc={item.desc} />
            ))}
          </div>
        </div>
      </section>
      <section className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-4xl sm:text-5xl font-normal tracking-wide text-neutral-900">{menuData.mains.title}</h2>
          <p className="text-xs sm:text-sm text-neutral-500 font-serif italic tracking-wide">{menuData.mains.description}</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="space-y-10 order-2 md:order-1">
            {menuData.mains.items.map((item, idx) => (
              <MenuItem key={idx} name={item.name} price={item.price} desc={item.desc} />
            ))}
          </div>
          <div className="w-full aspect-square overflow-hidden bg-neutral-100 shadow-sm order-1 md:order-2">
            <img src={menuData.mains.image} alt={menuData.mains.alt} className="w-full h-full object-cover" />
          </div>
        </div>
      </section>
      <section className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-4xl sm:text-5xl font-normal tracking-wide text-neutral-900">{menuData.pastries.title}</h2>
          <p className="text-xs sm:text-sm text-neutral-500 font-serif italic tracking-wide">{menuData.pastries.description}</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="w-full aspect-square overflow-hidden bg-neutral-100 shadow-sm">
            <img src={menuData.pastries.image} alt={menuData.pastries.alt} className="w-full h-full object-cover" />
          </div>
          <div className="space-y-10">
            {menuData.pastries.items.map((item, idx) => (
              <MenuItem key={idx} name={item.name} price={item.price} desc={item.desc} />
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}

function MenuItem({ name, price, desc }) {
  return (
    <div className="space-y-2 group">
      <div className="flex flex-col space-y-1">
        <div className="flex items-end justify-between text-right">
          <span className="text-xl sm:text-2xl font-normal text-left tracking-tight text-neutral-900 max-w-[80%] leading-snug">
            {name}
          </span>
          <span className="text-lg sm:text-xl font-medium font-serif text-neutral-900 whitespace-nowrap pl-4">
            {price}
          </span>
        </div>
        <div className="w-full border-b border-dashed border-neutral-300 pt-1" />
      </div>
      <p className="text-xs sm:text-sm font-light font-serif text-neutral-500 tracking-wide leading-relaxed text-left max-w-xl">
        {desc}
      </p>
    </div>
  );
}
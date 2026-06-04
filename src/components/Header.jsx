import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from "../assets/Logo.png";
import nav from "../assets/NaviOpen.png";

export default function Header() {
  const navigate=useNavigate()
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('home'); 
  const [isBlogDropdownOpen, setIsBlogDropdownOpen] = useState(true);

  const handleNavClick = (tabId) => {
    setActiveTab(tabId);
    if (tabId === 'blogs') {
      setIsBlogDropdownOpen(!isBlogDropdownOpen);
    } else {
      setIsOpen(false);
    }
  };

  return (
    <>
      <header className="font-serif max-w-7xl mx-auto px-6 py-6 md:py-8 flex items-center justify-between relative z-40">
        <div className="flex items-center space-x-8">
          {/* Wrapped the logo in a Link to seamlessly navigate back home */}
          <Link to="/" onClick={() => handleNavClick('home')}>
            <img onClick={()=>navigate("/")} className="h-10 w-auto object-contain cursor-pointer" src={logo} alt="FoodZero Logo" />
          </Link>
          <button 
            onClick={() => setIsOpen(true)}
            className="text-white hover:opacity-80 transition-opacity focus:outline-none" 
            aria-label="Open Menu"
          >
            <img className="h-8 w-auto object-contain" src={nav} alt="Menu Icon" />
          </button>
        </div>
        
        <div className="flex items-center space-x-6 md:space-x-10 text-white">
          <a href="tel:+86852346000" className="hidden sm:inline-block text-sm md:text-base font-medium tracking-wider hover:underline">
            +86 852 346 000
          </a>
          <a 
            href="/contact" 
            className="border border-white/60 px-5 py-2.5 text-sm md:text-base tracking-wider font-medium hover:bg-white hover:text-[#233002] transition-all duration-300"
          >
            Reservations
          </a>
        </div>
      </header>

      {/* Fullscreen Overlay Menu panel block wrapper */}
      <div 
        className={`fixed inset-0 z-50 transition-all duration-500 ease-in-out bg-cover bg-center overflow-y-auto ${
          isOpen ? 'opacity-100 pointer-events-auto scale-100' : 'opacity-0 pointer-events-none scale-105'
        }`}
        style={{ 
          backgroundImage: `linear-gradient(to right, rgba(35, 48, 2, 0.94), rgba(35, 48, 2, 0.88)), url('https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=1200')` 
        }}
      >
        <button 
          onClick={() => setIsOpen(false)}
          className="absolute top-8 left-6 md:left-12 text-white/70 hover:text-white transition-colors focus:outline-none"
          aria-label="Close Menu"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="min-h-full max-w-7xl mx-auto px-8 md:px-16 py-20 flex flex-col justify-center lg:grid lg:grid-cols-12 lg:gap-8 items-center text-white font-serif">
          
          <nav className="w-full lg:col-span-7 space-y-6 md:space-y-8 text-left">
            <ul className="space-y-4 md:space-y-5">
              
              {/* 2. Swapped native <a> anchors with <Link to="..."> components below */}
              <li className={`flex items-center font-serif text-4xl md:text-5xl lg:text-6xl tracking-wide transition-colors duration-300 ${activeTab === 'home' ? 'text-[#5C6E1E]' : 'text-white hover:text-[#5C6E1E]/80'}`}>
                <span className={`mr-3 font-serif text-2xl transition-opacity duration-300 ${activeTab === 'home' ? 'opacity-100' : 'opacity-0'}`}>•</span>
                <Link to="/" onClick={() => handleNavClick('home')}>HOME</Link>
              </li>

              <li className={`flex items-center font-serif text-4xl md:text-5xl lg:text-6xl tracking-wide transition-colors duration-300 ${activeTab === 'menu' ? 'text-[#5C6E1E]' : 'text-white hover:text-[#5C6E1E]/80'}`}>
                <span className={`mr-3 font-serif text-2xl transition-opacity duration-300 ${activeTab === 'menu' ? 'opacity-100' : 'opacity-0'}`}>•</span>
                <Link to="/menu" onClick={() => handleNavClick('menu')}>MENU</Link>
              </li>
              
              <li className="space-y-3">
                <div className={`flex items-center font-serif text-4xl md:text-5xl lg:text-6xl tracking-wide cursor-pointer transition-colors duration-300 ${activeTab === 'blogs' ? 'text-[#5C6E1E]' : 'text-white hover:text-[#5C6E1E]/80'}`}>
                  <span className={`mr-3 font-serif text-2xl transition-opacity duration-300 ${activeTab === 'blogs' ? 'opacity-100' : 'opacity-0'}`}>•</span>
                  <button onClick={() => handleNavClick('blogs')} className="text-left flex items-center gap-4 focus:outline-none">
                    <span>BLOGS</span>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={`w-6 h-6 transform transition-transform duration-300 ${isBlogDropdownOpen ? 'rotate-180' : 'rotate-0'}`}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                  </button>
                </div>
                
                <div className={`grid transition-all duration-300 ease-in-out ${isBlogDropdownOpen ? 'grid-rows-[1fr] opacity-100 mt-2' : 'grid-rows-[0fr] opacity-0 pointer-events-none'}`}>
                  <ul className="overflow-hidden pl-8 space-y-2.5 text-white/70 font-light text-base md:text-lg tracking-wide border-l border-white/10 ml-2">
                    {/* Keeps dropdown subitems routed relative to /blog */}
                    <li><Link to="/blogone" onClick={() => setIsOpen(false)} className="hover:text-white transition-colors block py-0.5">1 Column</Link></li>
                    <li><Link to="/blogtwo" onClick={() => setIsOpen(false)} className="hover:text-white transition-colors block py-0.5">2 Columns</Link></li>
                    <li><Link to="/singlepost" onClick={() => setIsOpen(false)} className="hover:text-white transition-colors block py-0.5">Sidebar Post</Link></li>
                  </ul>
                </div>
              </li>

              <li className={`flex items-center font-serif text-4xl md:text-5xl lg:text-6xl tracking-wide transition-colors duration-300 ${activeTab === 'about' ? 'text-[#5C6E1E]' : 'text-white hover:text-[#5C6E1E]/80'}`}>
                <span className={`mr-3 font-serif text-2xl transition-opacity duration-300 ${activeTab === 'about' ? 'opacity-100' : 'opacity-0'}`}>•</span>
                <Link to="/about" onClick={() => handleNavClick('about')}>ABOUT</Link>
              </li>

              <li className={`flex items-center font-serif text-4xl md:text-5xl lg:text-6xl tracking-wide transition-colors duration-300 ${activeTab === 'contact' ? 'text-[#5C6E1E]' : 'text-white hover:text-[#5C6E1E]/80'}`}>
                <span className={`mr-3 font-serif text-2xl transition-opacity duration-300 ${activeTab === 'contact' ? 'opacity-100' : 'opacity-0'}`}>•</span>
                <Link to="/contact" onClick={() => handleNavClick('contact')}>CONTACT</Link>
              </li>
            </ul>
          </nav>

          <div className="w-full lg:col-span-5 mt-12 lg:mt-0 space-y-8 text-left lg:border-l lg:border-dashed lg:border-white/20 lg:pl-16 self-center">
            <div className="space-y-4">
              <h4 className="font-serif text-2xl font-normal tracking-wide">Contact</h4>
              <div className="w-full border-t border-dashed border-white/30 my-2 max-w-[240px] lg:max-w-none"></div>
              <div className="text-white/80 font-light text-sm md:text-base space-y-2 leading-relaxed">
                <p>
                  <a href="tel:+86852346000" className="hover:underline">+86 852 346 000</a> <br />
                  <a href="mailto:info@foodzero.com" className="hover:underline">info@foodzero.com</a>
                </p>
                <p className="pt-2">
                  1959 Sepulveda Blvd. <br />
                  Culver City, CA, 90230
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-6 pt-2">
              <a href="#instagram" className="text-white hover:text-[#5C6E1E] transition-colors" aria-label="Instagram">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="#twitter" className="text-white hover:text-[#5C6E1E] transition-colors" aria-label="Twitter">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="#facebook" className="text-white hover:text-[#5C6E1E] transition-colors" aria-label="Facebook">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
              </a>
              <a href="#youtube" className="text-white hover:text-[#5C6E1E] transition-colors" aria-label="YouTube">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
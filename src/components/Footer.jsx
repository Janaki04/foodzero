import React from 'react';
import { FaInstagram, FaTwitter, FaFacebookF, FaYoutube } from 'react-icons/fa';
import { toast } from "react-toastify";


export default function Footer() {
  return (
    <footer className="font-serif bg-[#233000] text-white  selection:bg-white selection:text-[#233002]">
      
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 pt-20 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          <div className="md:col-span-4 lg:col-span-3">
            <h2 className="text-start font-serif text-5xl lg:text-6xl font-bold tracking-wide leading-tight">
              Food <br /> Zero.
            </h2>
          </div>

          <div className="md:col-span-4 lg:col-span-3 space-y-6">
            <h3 className="text-start font-serif text-xl lg:text-2xl font-normal tracking-wide">
              Contact
            </h3>
            <div className="space-y-4 text-white/80 font-light text-sm lg:text-base leading-relaxed">
              <p className='text-start'>
                <a href="tel:+86852346000" className="hover:underline transition-all">
                  +86 852 346 000
                </a>
                <br />
                <a href="mailto:info@foodzero.com" className="hover:underline transition-all">
                  info@foodzero.com
                </a>
              </p>
              <p className="text-start pt-2">
                1959 Sepulveda Blvd. <br />
                Culiver City, CA, 90230
              </p>
            </div>
          </div>

          <div className="md:col-span-4 lg:col-span-6 space-y-6">
            <h3 className="text-start font-serif text-xl lg:text-2xl font-normal tracking-wide">
              Never Miss a Recipe
            </h3>
            
            <form 
              onSubmit={(e) => e.preventDefault()} 
              className="flex flex-col sm:flex-row items-stretch gap-4 w-full max-w-xl"
            >
              <div className="relative flex-grow">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full bg-transparent border border-white px-5 py-4 text-sm md:text-base placeholder-white/50 text-white outline-none focus:bg-white/5 transition-all duration-200"
                  required
                />
              </div>
              <button
              onClick={()=>toast.success("Email Subscribed.We look forward to welcoming you soon!")}
                type="submit"
                className="bg-[#5C6E1E] hover:bg-[#4a5918] text-white font-serif text-lg px-8 py-4 sm:py-0 tracking-wide transition-all duration-300 active:scale-[0.98]"
              >
                Subscribe
              </button>
            </form>
            
            <p className="text-start text-white/50 font-light text-xs tracking-wide">
              Join our subscribers and get best recipe delivered each week!
            </p>
          </div>

        </div>
      </div>

      <div className="w-full border-t border-dashed border-white/20"></div>

      <div className="bg-[#233000]">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-8 flex flex-col sm:flex-row justify-between items-center gap-6">
          
          <p className="text-white/70 font-light text-sm md:text-base tracking-wide text-center sm:text-left">
            © 2020 Zero Inc. All rights Reserved
          </p>

          <div className="flex items-center space-x-6">
            <a href="#instagram" className="text-white hover:text-[#5C6E1E] text-lg transition-colors" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="#twitter" className="text-white hover:text-[#5C6E1E] text-lg transition-colors" aria-label="Twitter">
              <FaTwitter />
            </a>
            <a href="#facebook" className="text-white hover:text-[#5C6E1E] text-lg transition-colors" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="#youtube" className="text-white hover:text-[#5C6E1E] text-lg transition-colors" aria-label="YouTube">
              <FaYoutube />
            </a>
          </div>

        </div>
      </div>

    </footer>
  );
}
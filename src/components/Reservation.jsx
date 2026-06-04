import React, { useState } from 'react';


export default function Reservation() {
  const [date, setDate] = useState('2021-11-16'); 
  const [time, setTime] = useState('18:00');
  const [guests, setGuests] = useState('2 Person');

  return (
    <section className="bg-[#EBF1E4] text-[#233000] min-h-[600px] flex items-center justify-center py-20 px-6 font-serif">
      <div className="max-w-6xl w-full mx-auto text-center space-y-12">
        
        <div className="space-y-4">
          <h2 className="text-[#233000] font-serif text-5xl md:text-6xl lg:text-7xl font-normal tracking-tight">
            Make a Reservation
          </h2>
          <p className="text-[#233000]/70 font-light text-sm md:text-base tracking-wide">
            Get in touch with restaurant
          </p>
        </div>

        <form 
          onSubmit={(e) => e.preventDefault()} 
          className="max-w-5xl mx-auto space-y-8 md:space-y-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            
            <div className="relative border border-[#233002] bg-[#EBF1E4]/50 focus-within:bg-white transition-all duration-200">
              <input
                type="text"
                defaultValue="16/22/2021"
                placeholder="MM/DD/YYYY"
                className="w-full bg-transparent px-6 py-4 md:py-5 text-sm md:text-base tracking-wide text-[#233002] placeholder-[#233002]/50 outline-none appearance-none"
              />
            </div>

            <div className="relative border border-[#233002] bg-[#EBF1E4]/50 focus-within:bg-white transition-all duration-200">
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full bg-transparent px-6 py-4 md:py-5 text-sm md:text-base tracking-wide text-[#233002] outline-none appearance-none cursor-pointer pr-12"
              >
                <option value="17:00">5:00 pm</option>
                <option value="18:00">6:00 pm</option>
                <option value="19:00">7:00 pm</option>
                <option value="20:00">8:00 pm</option>
              </select>
              <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-[#233002]">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </div>
            </div>

            <div className="relative border border-[#233002] bg-[#EBF1E4]/50 focus-within:bg-white transition-all duration-200">
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full bg-transparent px-6 py-4 md:py-5 text-sm md:text-base tracking-wide text-[#233002] outline-none appearance-none cursor-pointer pr-12"
              >
                <option value="1 Person">1 Person</option>
                <option value="2 Person">2 Person</option>
                <option value="3 Person">3 Person</option>
                <option value="4 Person">4 Person</option>
                <option value="5+ Person">5+ People</option>
              </select>
              <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-[#233002]">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </div>
            </div>

          </div>

          <div className="pt-2">
            <button
             onClick={()=>toast.success("Reservation logged! We look forward to welcoming you soon!")}
              type="submit"
              className="bg-[#233000] text-[#EBF1E4] font-serif text-lg md:text-xl px-12 py-2 md:py-2 min-w-[220px] transition-all duration-300 hover:bg-[#344605] active:scale-[0.98] shadow-md"
            >
              Book Now
            </button>
          </div>

        </form>
      </div>
    </section>
  );
}
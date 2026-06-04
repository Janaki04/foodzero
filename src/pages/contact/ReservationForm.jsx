import React, { useState } from 'react';
import orange from "../../assets/Mint.png"




export default function ReservationForm() {
  // 1. Unified State Pipeline for Form Collection
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    date: '',
    time: '18:00', 
    guests: '2'    
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Reservation Submitted Successfully:", formData);
    setIsSubmitted(true);
    
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section className="bg-[#EBF1E6] text-[#233000] font-serif antialiased py-20 px-6 sm:px-12 lg:px-16 min-h-screen flex items-center justify-center">
      <div className="w-full max-w-4xl mx-auto relative space-y-12">
        
      
        <div className="relative pt-12 text-center md:text-left">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 md:left-4 md:translate-x-0 w-32 h-32 pointer-events-none select-none opacity-30 md:opacity-100 z-0">
           <img src={orange}/>
          </div>

          <div className="relative z-10 space-y-2">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-normal tracking-wide text-neutral-900">
              Make a Reservation
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 font-serif tracking-widest uppercase">
              Get in touch with restaurant
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 font-serif relative z-10">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              required
              value={formData.firstName}
              onChange={handleChange}
              className="w-full bg-[#EBF1E6] border border-neutral-800 px-5 py-4 text-neutral-900 placeholder-neutral-600 focus:outline-none focus:ring-1 focus:ring-[#5C6E1E] transition-all text-base"
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              required
              value={formData.lastName}
              onChange={handleChange}
              className="w-full bg-[#EBF1E6] border border-neutral-800 px-5 py-4 text-neutral-900 placeholder-neutral-600 focus:outline-none focus:ring-1 focus:ring-[#5C6E1E] transition-all text-base"
            />
          </div>

          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-[#EBF1E6] border border-neutral-800 px-5 py-4 text-neutral-900 placeholder-neutral-600 focus:outline-none focus:ring-1 focus:ring-[#5C6E1E] transition-all text-base"
            />
          </div>

          <div>
            <input
              type="tel"
              name="phone"
              placeholder="Phone"
              required
              value={formData.phone}
              onChange={handleChange}
              className="w-full bg-[#EBF1E6] border border-neutral-800 px-5 py-4 text-neutral-900 placeholder-neutral-600 focus:outline-none focus:ring-1 focus:ring-[#5C6E1E] transition-all text-base"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <input
              type="date"
              name="date"
              required
              value={formData.date}
              onChange={handleChange}
              className="w-full bg-[#EBF1E6] border border-neutral-800 px-5 py-4 text-neutral-900 placeholder-neutral-600 focus:outline-none focus:ring-1 focus:ring-[#5C6E1E] transition-all text-base"
            />

            <div className="relative">
              <select
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="w-full bg-[#EBF1E6] border border-neutral-800 px-5 py-4 text-neutral-900 placeholder-neutral-600 focus:outline-none focus:ring-1 focus:ring-[#5C6E1E] transition-all text-base appearance-none cursor-pointer"
              >
                <option value="11:00">11:00 am (Brunch)</option>
                <option value="12:00">12:00 pm (Lunch)</option>
                <option value="13:00">1:00 pm</option>
                <option value="17:00">5:00 pm</option>
                <option value="18:00">6:00 pm (Dinner)</option>
                <option value="19:00">7:00 pm</option>
                <option value="20:00">8:00 pm</option>
              </select>
              {/* Down chevron icon positioning layer */}
              <div className="absolute inset-y-0 right-5 flex items-center pointer-events-none text-neutral-800">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </div>
            </div>
          </div>

          <div className="relative">
            <select
              name="guests"
              value={formData.guests}
              onChange={handleChange}
              className="w-full bg-[#EBF1E6] border border-neutral-800 px-5 py-4 text-neutral-900 placeholder-neutral-600 focus:outline-none focus:ring-1 focus:ring-[#5C6E1E] transition-all text-base appearance-none cursor-pointer"
            >
              <option value="1">1 Person</option>
              <option value="2">2 Person</option>
              <option value="3">3 Person</option>
              <option value="4">4 Person</option>
              <option value="5">5+ Persons (Large Event)</option>
            </select>
            <div className="absolute inset-y-0 right-5 flex items-center pointer-events-none text-neutral-800">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </div>
          </div>

        
          <div className="text-center pt-6">
            <button
            
              type="submit"
              className="bg-[#4C5E1F] text-white font-serif tracking-widest text-base px-12 py-4 shadow-sm hover:bg-[#3B4A18] active:scale-[0.99] transition-all duration-200 focus:outline-none min-w-[200px]"
            >
              Book Now
            </button>
          </div>

        </form>

        {isSubmitted && (
          <div className="p-4 bg-[#4C5E1F] text-white font-serif text-center rounded-sm transition-all animate-fade-in shadow-md">
            ✓ Reservation logged! We look forward to welcoming you soon.
          </div>
        )}

      </div>
    </section>
  );
}
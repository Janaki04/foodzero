import React, { useState } from 'react';
import Header from '../../components/Header';
import { toast } from "react-toastify";


export default function SingleBlogPostDetail() {
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { name: "Fashion", count: 16 },
    { name: "Food", count: 20 },
    { name: "Music", count: 12 },
    { name: "Travel", count: 36 }
  ];

  const recentComments = [
    { author: "John Moore", target: "Vegan baked oatmeal with fresh berries" },
    { author: "Alysa", target: "50 Foods That Are Super Healthy" },
    { author: "Camilla", target: "How Many Carbs Should You Eat for Weight Loss?" },
    { author: "Dalton", target: "22 Foods That Can Give You More Energy" }
  ];

  const recentPosts = [
    { id: 10, title: "Vegan baked oatmeal with fresh berries", date: "October 17, 2021", image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=120&h=120&q=80" },
    { id: 11, title: "Vegan baked oatmeal with fresh berries", date: "October 17, 2021", image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=120&h=120&q=80" },
    { id: 12, title: "Vegan baked oatmeal with fresh berries", date: "October 17, 2021", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=120&h=120&q=80" },
    { id: 13, title: "Vegan baked oatmeal with fresh berries", date: "October 17, 2021", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=120&h=120&q=80" }
  ];

  const tags = ["Design", "Photography", "Images", "Video", "Music", "Travel"];

  return (
    <div className="w-full bg-white text-[#233000] font-serif antialiased min-h-screen selection:bg-[#233000] selection:text-white">
      <main className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-12 sm:py-20">
        
        <nav aria-label="Breadcrumb" className="text-xs sm:text-sm font-serif text-neutral-400 mb-12 flex space-x-2 justify-start">
          <span className="hover:text-neutral-600 cursor-pointer">Home</span>
          <span>/</span>
          <span className="hover:text-neutral-600 cursor-pointer">Blog</span>
          <span>/</span>
          <span className="text-neutral-800 font-medium truncate max-w-xs">Three Ideas for Cooking Goat Meat at Home</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
          <article className="col-span-1 lg:col-span-8 space-y-8 text-neutral-700 font-serif text-sm sm:text-base leading-relaxed text-left">
            
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibust imperdiet. Turpis egestas ultricies purus auctor tincidunt. Convallis pellentesque quis fringilla sagittis. Egestas in risus sit nunc nunc, arcu donec nam etiam. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibust imperdiet. Turpis egestas ultricies purus auctor tincidunt lacus nunc.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 pt-4">
              <div className="sm:col-span-7 aspect-[4/3] bg-neutral-100 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=600&q=80" alt="Main dish detail" className="w-full h-full object-cover" />
              </div>
              <div className="sm:col-span-5 flex flex-col gap-4">
                <div className="aspect-[4/3] bg-neutral-100 overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1515003844-1b9d4501a4b8?auto=format&fit=crop&w=400&q=80" alt="Herbs preparation" className="w-full h-full object-cover" />
                </div>
                <div className="aspect-[4/3] bg-neutral-100 overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=400&q=80" alt="Plating composition" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>

            <p className="pt-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibust imperdiet. Turpis egestas ultricies purus auctor tincidunt lacus nunc. Convallis pellentesque quis fringilla sagittis. Egestas in risus sit nunc nunc, arcu donec nam etiam. Lorem ipsum dolor sit amet, consectetur adipiscing elit
            </p>

            <blockquote className="relative py-6 px-4 sm:px-10 text-center font-serif text-lg sm:text-xl lg:text-2xl text-[#5B6E1E] italic bg-neutral-50/60 my-8 border-l-4 border-[#5B6E1E]">
              <span className="block mb-2 text-5xl font-serif opacity-20 text-left h-3 -mt-4">“</span>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibust imperdiet. Turpis egestas ultricies purus auctor tincidunt lacus nunc.
              <span className="block text-5xl font-serif opacity-20 text-right h-3 -mb-4">”</span>
            </blockquote>

            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibust imperdiet. Turpis egestas ultricies purus auctor tincidunt. Convallis pellentesque quis fringilla sagittis. Egestas in risus sit nunc nunc, arcu donec nam etiam. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibust imperdiet. Turpis egestas ultricies purus auctor tincidunt lacus nunc. Convallis pellentesque quis fringilla sagittis. Egestas in risus sit nunc nunc, arcu donec nam etiam. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-8 pb-4 border-b border-neutral-100">
              <span className="font-serif font-semibold text-neutral-900 mr-2">Tags:</span>
              {tags.map((tag, idx) => (
                <span key={idx} className="border border-neutral-200 text-neutral-500 font-serif text-xs px-4 py-1.5 hover:bg-neutral-50 cursor-pointer">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 bg-neutral-50/50 p-6 sm:p-8 mt-12">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden shrink-0 bg-neutral-100">
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80" alt="Julie Christie biography" className="w-full h-full object-cover" />
              </div>
              <div className="space-y-2 text-center sm:text-left">
                <h3 className="font-serif text-xl font-normal text-neutral-900">Julie Christie</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibust imperdiet. Purus egestas ultricies purus.
                </p>
              </div>
            </div>

          </article>

          <aside className="col-span-1 lg:col-span-4 space-y-12 text-left">
            
            <div className="space-y-4">
              <div className="relative border-b-2 border-neutral-900 pb-2">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search....." 
                  className="w-full bg-transparent font-serif text-sm focus:outline-none placeholder-neutral-400 text-neutral-800 pr-8"
                />
                <svg className="w-4 h-4 text-neutral-800 absolute right-2 bottom-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-serif text-lg font-bold tracking-wide text-neutral-900 border-b border-dotted border-neutral-300 pb-2">Categories</h4>
              <ul className="space-y-3 font-serif text-sm text-neutral-600">
                {categories.map((cat, i) => (
                  <li key={i} className="flex justify-between items-center group cursor-pointer hover:text-[#5B6E1E]">
                    <span>{cat.name}</span>
                    <span className="text-neutral-400 group-hover:text-[#5B6E1E]">{cat.count}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-serif text-lg font-bold tracking-wide text-neutral-900 border-b border-dotted border-neutral-300 pb-2">Recent Comments</h4>
              <ul className="space-y-4 font-serif text-xs sm:text-sm text-neutral-600">
                {recentComments.map((comment, i) => (
                  <li key={i} className="border-l-2 border-neutral-200 pl-3 py-0.5 space-y-0.5">
                    <span className="text-neutral-900 font-medium">{comment.author}</span>
                    <p className="text-neutral-400 line-clamp-1 italic">"{comment.target}"</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-serif text-lg font-bold tracking-wide text-neutral-900 border-b border-dotted border-neutral-300 pb-2">Archives</h4>
              <ul className="space-y-3 font-serif text-sm text-neutral-600">
                <li className="flex justify-between cursor-pointer hover:text-[#5B6E1E]"><span>October 2021</span><span>12</span></li>
                <li className="flex justify-between cursor-pointer hover:text-[#5B6E1E]"><span>September 2021</span><span>6</span></li>
                <li className="flex justify-between cursor-pointer hover:text-[#5B6E1E]"><span>August 2021</span><span>23</span></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-serif text-lg font-bold tracking-wide text-neutral-900 border-b border-dotted border-neutral-300 pb-2">Recent Posted</h4>
              <div className="space-y-4">
                {recentPosts.map((post, i) => (
                  <div key={i} className="flex items-center space-x-4 group cursor-pointer">
                    <div className="w-16 h-16 bg-neutral-100 shrink-0 overflow-hidden">
                      <img src={post.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    <div className="space-y-1">
                      <h5 className="font-serif text-sm text-neutral-900 leading-snug line-clamp-2 group-hover:text-[#5B6E1E] transition-colors">
                        {post.title}
                      </h5>
                      <span className="font-serif text-[11px] text-neutral-400 block">{post.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-serif text-lg font-bold tracking-wide text-neutral-900 border-b border-dotted border-neutral-300 pb-2">Tags</h4>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, i) => (
                  <span key={i} className="border border-neutral-200 text-neutral-500 font-serif text-xs px-3 py-1.5 hover:border-neutral-900 cursor-pointer transition-colors">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

          </aside>
        </div>
      </main>

      <footer className="w-full border-t border-neutral-100 grid grid-cols-1 md:grid-cols-2">
        
        <div 
          className="relative h-44 sm:h-60 flex flex-col justify-center items-start px-8 sm:px-16 text-white bg-cover bg-center text-left group cursor-pointer overflow-hidden"
          style={{ backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.6), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80')` }}
        >
          <div className="z-10 space-y-1 sm:space-y-2">
            <div className="flex items-center space-x-2 font-serif text-xs uppercase tracking-widest text-white/70">
              <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>Previous Post</span>
            </div>
            <h4 className="font-serif text-base sm:text-xl lg:text-2xl font-normal max-w-sm leading-snug group-hover:text-white/80 transition-colors">
              7 Reasons to Start Your Day With Lemon Water
            </h4>
          </div>
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/25 transition-colors duration-300" />
        </div>

        <div 
          className="relative h-44 sm:h-60 flex flex-col justify-center items-end px-8 sm:px-16 text-white bg-cover bg-center text-right group cursor-pointer overflow-hidden border-t md:border-t-0 md:border-l border-white/10"
          style={{ backgroundImage: `linear-gradient(to left, rgba(0,0,0,0.6), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80')` }}
        >
          <div className="z-10 space-y-1 sm:space-y-2">
            <div className="flex items-center justify-end space-x-2 font-serif text-xs uppercase tracking-widest text-white/70">
              <span>Next Post</span>
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
            <h4 className="font-serif text-base sm:text-xl lg:text-2xl font-normal max-w-sm leading-snug group-hover:text-white/80 transition-colors">
              12 Sparkling Wines We're Loving This Summer
            </h4>
          </div>
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/25 transition-colors duration-300" />
        </div>

      </footer>
    </div>
  );
}
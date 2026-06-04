import React, { useState } from 'react';
import Header from '../../components/Header'; 
import Footer from '../../components/Footer';
import heroBg from '../../assets/Blog.png';
import blog1 from '../../assets/Feature Image.png';
import blog2 from '../../assets/Feature Image (1).png';
import blog3 from '../../assets/Feature Image (2).png';
import blog4 from '../../assets/Feature Image (3).png';
import blog5 from '../../assets/Feature Image (4).png';
import blog6  from "../../assets/Feature Image (5).png";

export default function BlogOneColumn() {
  const initialPosts = [
    {
      id: 1,
      category: "Fashion",
      image: blog1,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80",
      author: "Julie Christie",
      date: "October 17, 2021",
      time: "3:33 pm",
      comments: "2 comments",
      title: "Fruit and vegetables and protection against diseases",
      excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibust imperdiet. Turpis egestas ultricies purus auctor tincidunt."
    },
    {
      id: 2,
      category: "Fashion",
      image: blog2,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&h=100&q=80",
      author: "Dianne Russell",
      date: "October 17, 2021",
      time: "3:33 pm",
      comments: "2 comments",
      title: "Asparagus Spring Salad with Rocket, Goat's Cheese",
      excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibust imperdiet. Turpis egestas ultricies purus auctor tincidunt."
    },
    {
      id: 3,
      category: "Fashion",
      image: blog3,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80",
      author: "Jenifer Lopez",
      date: "October 17, 2021",
      time: "3:33 pm",
      comments: "2 comments",
      title: "The Best Style of Dough for Dumplings",
      excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibust imperdiet. Turpis egestas ultricies purus auctor tincidunt."
    },
     {
      id: 4,
      category: "Fashion",
      image: blog6,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80",
      author: "Leslie Alexander",
      date: "October 17, 2021",
      time: "3:33 pm",
      comments: "2 comments",
      title: "12 Sparkling Wines We're Loving This Summer",
      excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibust imperdiet. Turpis egestas ultricies purus auctor tincidunt."
    }
  ];

  const secondaryPosts = [
    {
      id: 5,
      category: "Fashion",
      image: blog4,
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100&q=80",
      author: "Theresa Webb",
      date: "October 17, 2021",
      time: "3:33 pm",
      comments: "2 comments",
      title: "Three Ideas for Cooking Goat Meat at Home",
      excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibust imperdiet. Turpis egestas ultricies purus auctor tincidunt."
    },
    {
      id: 6,
      category: "Fashion",
      image: blog5,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80",
      author: "Leslie Alexander",
      date: "October 17, 2021",
      time: "3:33 pm",
      comments: "2 comments",
      title: "12 Sparkling Wines We're Loving This Summer",
      excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibust imperdiet. Turpis egestas ultricies purus auctor tincidunt."
    }
  ];

  const [posts, setPosts] = useState(initialPosts);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const simulateLoadMore = () => {
    if (isLoading || !hasMore) return;
    setIsLoading(true);

    setTimeout(() => {
      setPosts((prev) => [...prev, ...secondaryPosts]);
      setIsLoading(false);
      setHasMore(false); 
    }, 1200);
  };

  return (
    <>
    <div className="w-full bg-[#FFF] text-[#233000] font-serif antialiased min-h-screen selection:bg-[#233000] selection:text-white">
    
      <section 
        className="relative h-[50vh] sm:h-[60vh] md:h-[65vh] w-full flex flex-col justify-start bg-cover bg-center overflow-hidden text-white"
       style={{ 
  backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.6)), url('${heroBg}')` 
}}
      >
        <div className="w-full z-50 absolute top-0 left-0">
          <Header />
        </div>

        <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 mt-auto mb-auto pt-24 text-center z-10 space-y-4">
          <h1 className="text-4xl sm:text-6xl md:text-[76px] font-normal tracking-wide leading-tight">
            Blog List - One Column
          </h1>
          <p className="font-serif text-xs sm:text-sm md:text-base opacity-90 max-w-md mx-auto tracking-wide font-light text-white/90">
            It is easy way to create your beautiful blog for daily
          </p>
        </div>
      </section>

  
      <main className="max-w-6xl mx-auto px-6 sm:px-12 lg:px-16 py-12 sm:py-20">
        
        <nav aria-label="Breadcrumb" className="text-xs sm:text-sm font-serif text-neutral-400 mb-16 sm:mb-24 flex space-x-2 justify-start">
          <span className="hover:text-neutral-600 cursor-pointer transition-colors">Home</span>
          <span>/</span>
          <span className="hover:text-neutral-600 cursor-pointer transition-colors">Blog</span>
          <span>/</span>
          <span className="text-neutral-800 font-medium">Blog List One Column</span>
        </nav>

        <div className="space-y-16 sm:space-y-24 md:space-y-32">
          {posts.map((post) => (
            <article 
              key={post.id} 
              className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-16 items-center group"
            >
              
              <div className="col-span-1 md:col-span-6 relative aspect-square md:aspect-[1.15/1] w-full overflow-hidden bg-neutral-100">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 bg-[#5B6E1E] text-white font-serif text-xs px-5 py-2 tracking-wider">
                  {post.category}
                </span>
              </div>

              <div className="col-span-1 md:col-span-6 space-y-4 text-left flex flex-col justify-center">
                
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] sm:text-xs font-serif text-neutral-500">
                  <div className="w-5 h-5 rounded-full overflow-hidden bg-neutral-200">
                    <img src={post.avatar} alt={post.author} className="w-full h-full object-cover" />
                  </div>
                  <span className="text-neutral-800 font-medium">{post.author}</span>
                  <span className="text-neutral-300">•</span>
                  <span>{post.date}</span>
                  <span className="text-neutral-300">•</span>
                  <span>{post.time}</span>
                  <span className="text-neutral-300">•</span>
                  <span>{post.comments}</span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl lg:text-[36px] font-normal leading-snug text-neutral-900 group-hover:text-[#5B6E1E] transition-colors duration-200">
                  {post.title}
                </h2>
                
                <div className="w-full border-b border-dotted border-neutral-300 pt-1" />
                
                <p className="font-serif text-sm sm:text-base text-neutral-600 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="pt-2">
                  <a 
                    href={`/blog/${post.id}`}
                    className="inline-flex items-center space-x-2 font-serif text-sm font-semibold tracking-wider text-neutral-900 hover:text-[#5B6E1E] transition-colors group/link"
                  >
                    <span>Read More</span>
                    <svg 
                      className="w-5 h-4 transform transition-transform duration-200 group-hover/link:translate-x-1.5" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                </div>

              </div>
            </article>
          ))}
        </div>

        <footer className="mt-24 sm:mt-32 flex justify-center w-full">
          {hasMore ? (
            <button
              onClick={simulateLoadMore}
              disabled={isLoading}
              className="font-serif text-sm sm:text-base tracking-wide border border-neutral-900 px-12 py-3.5 bg-white text-neutral-900 font-medium hover:bg-neutral-900 hover:text-white transition-all duration-300 min-w-[160px] flex items-center justify-center disabled:opacity-60 disabled:cursor-wait"
            >
              {isLoading ? (
                <span className="inline-flex items-center space-x-2">
                  <svg className="animate-spin h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Loading...</span>
                </span>
              ) : (
                "Loading..."
              )}
            </button>
          ) : (
            <span className="font-serif text-xs uppercase tracking-widest text-neutral-400">
              All stories successfully caught up
            </span>
          )}
        </footer>

      </main>
    </div>
    <Footer/>
    </>
  );
}
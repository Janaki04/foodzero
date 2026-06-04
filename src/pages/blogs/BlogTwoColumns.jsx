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


export default function BlogTwoColumns() {
  const allPosts = [
    {
      id: 1,
      category: "Fashion",
      image: blog1,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
      author: "Julie Christie",
      date: "October 17, 2021",
      time: "3:33 pm",
      comments: "2 comments",
      title: "Fruit and vegetables and protection against diseases",
      excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
      id: 2,
      category: "Fashion",
      image: blog2,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
      author: "Dianne Russell",
      date: "October 17, 2021",
      time: "3:33 pm",
      comments: "2 comments",
      title: "Asparagus Spring Salad with Rocket, Goat's Cheese",
      excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
      id: 3,
      category: "Fashion",
      image: blog3,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
      author: "Jenifer Lopez",
      date: "October 17, 2021",
      time: "3:33 pm",
      comments: "2 comments",
      title: "The Best Style of Dough for Dumplings tasty",
      excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
      id: 4,
      category: "Fashion",
      image: blog4,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
      author: "Theresa Webb",
      date: "October 17, 2021",
      time: "3:33 pm",
      comments: "2 comments",
      title: "7 Reasons to Start Your Day With Lemon Water",
      excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
      id: 5,
      category: "Fashion",
      image: blog5,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
      author: "Cody Fisher",
      date: "October 17, 2021",
      time: "3:33 pm",
      comments: "2 comments",
      title: "Three Ideas for Cooking Goat Meat at Home",
      excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
      id: 6,
      category: "Fashion",
      image: blog6,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
      author: "Leslie Alexander",
      date: "October 17, 2021",
      time: "3:33 pm",
      comments: "2 comments",
      title: "12 Sparkling Wines We're Loving This Summer",
      excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    }
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 4; 

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 400, behavior: 'smooth' });
    }
  };

  return (
    <>
    <div className="w-full bg-white text-[#233000] antialiased min-h-screen selection:bg-[#233000] selection:text-white">
  
      <section 
        className="relative h-[45vh] sm:h-[55vh] md:h-[65vh] w-full flex flex-col justify-start bg-cover bg-center overflow-hidden text-white"
        style={{ 
          backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.55)), url('${heroBg}')` 
        }}
      >
        <div className="w-full z-30">
          <Header />
        </div>

        <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 mt-auto mb-auto text-center z-10 space-y-3">
          <h1 className="font-serif text-4xl sm:text-6xl md:text-[76px] font-normal tracking-wide leading-tight">
            Blogs - Two Columns
          </h1>
          <p className="font-serif text-xs sm:text-sm md:text-base opacity-90 max-w-md mx-auto tracking-wide font-light text-white/90">
            It is easy way to create your beautiful blog for daily
          </p>
        </div>
      </section>
      <main className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-10 sm:py-16">
        
        {/* Breadcrumb Navigation Line */}
        <nav aria-label="Breadcrumb" className="text-xs sm:text-sm font-serif text-neutral-400 mb-12 flex space-x-1 justify-start">
          <span>Home</span>
          <span>/</span>
          <span>Blog</span>
          <span>/</span>
          <span className="text-neutral-800 font-medium">Blog Two Columns</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 lg:gap-y-14">
          {allPosts.map((post) => (
            <article key={post.id} className="group flex flex-col space-y-5">
              
              <div className="relative aspect-square w-full overflow-hidden bg-neutral-100 shadow-sm">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 right-4 bg-[#5B6E1E] text-white font-serif text-xs px-6 py-2 tracking-wider">
                  {post.category}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-[11px] sm:text-xs font-serif text-neutral-500 pt-1">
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

              <div className="space-y-4 text-left">
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-[34px] font-normal leading-snug text-neutral-900 group-hover:text-[#5B6E1E] transition-colors duration-200 max-w-xl">
                  {post.title}
                </h2>
                
                <div className="w-full border-b border-dotted border-neutral-300 pt-1" />
                
                <p className="font-serif text-sm text-neutral-600 leading-relaxed max-w-xl">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-2 text-left">
                <a 
                  href={`/blog/${post.id}`}
                  className="inline-flex items-center space-x-2 font-serif text-sm font-semibold tracking-wider text-neutral-900 hover:text-[#5B6E1E] transition-colors group/link"
                >
                  <span>Read More</span>
                  <svg 
                    className="w-4 h-4 transform transition-transform duration-200 group-hover/link:translate-x-1" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>

            </article>
          ))}
        </div>
        <footer className="mt-10 lg:mt-22 pt-6 border-t border-transparent flex justify-center">
          <nav aria-label="Pagination Navigation Grid" className="inline-flex space-x-2 font-serif text-xs sm:text-sm font-medium text-neutral-800">
            
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`px-4 py-2.5 border border-neutral-300 rounded-none bg-white hover:bg-neutral-50 transition-all ${currentPage === 1 ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              Prev
            </button>

            {[1, 2, 3, 4].map((pageNum) => (
              <button
                key={pageNum}
                onClick={() => handlePageChange(pageNum)}
                className={`w-10 h-10 sm:w-11 sm:h-11 border transition-all flex items-center justify-center ${
                  currentPage === pageNum
                    ? 'border-neutral-900 bg-[#233000] text-white'
                    : 'border-neutral-300 bg-white hover:bg-neutral-50 text-neutral-800'
                }`}
              >
                {pageNum}
              </button>
            ))}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={`px-4 py-2.5 border border-neutral-300 rounded-none bg-white hover:bg-neutral-50 transition-all ${currentPage === totalPages ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}`}
            >
              Next
            </button>

          </nav>
        </footer>

      </main>
    </div>
      <Footer/>
    </>
  );
}
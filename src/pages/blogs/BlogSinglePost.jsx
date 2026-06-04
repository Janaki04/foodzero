import React from 'react';
import Header from '../../components/Header';
import SingleBlogPostDetail from "./SingleBlogPostDetail"
import BlogCommentsSection from './BlogCommentsSection';
import Footer from '../../components/Footer';

export default function BlogSinglePost() {
  const postData = {
    title: "Three Ideas for Cooking Goat Meat at Home",
    category: "Fashion",
    bgImage: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1600&q=80", // Premium dynamic food dish alternative
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    author: "Julie Christie",
    date: "October 17,2021",
    time: "3:33 pm",
    comments: "2 comments"
  };

  return (
    <>
    <section 
      className="relative min-h-[75vh] sm:h-screen w-full flex flex-col justify-start bg-cover bg-center overflow-hidden antialiased text-white pb-16 lg:pb-0 selection:bg-white selection:text-black"
      style={{ 
        backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.55)), url('${postData.bgImage}')` 
      }}
    >
      <div className="w-full z-50 absolute top-0 left-0">
        <Header />
      </div>

      <div className="w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 mt-auto mb-auto pt-32 lg:pt-20 z-10 text-left flex flex-col items-start justify-center">
        <div className="max-w-4xl space-y-5 sm:space-y-6">
          
          <div className="inline-block border border-white/60 px-5 py-1.5 backdrop-blur-[2px] transition-all hover:bg-white/10 select-none">
            <span className="font-serif text-xs sm:text-sm tracking-widest font-normal uppercase text-white/90">
              {postData.category}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-[72px] xl:text-[80px] leading-[1.15] tracking-tight font-normal text-white max-w-3xl">
            {postData.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-serif text-xs sm:text-sm text-white/80 pt-2 tracking-wide font-light">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-white/20 shadow-sm mr-1">
              <img 
                src={postData.avatar} 
                alt={postData.author} 
                className="w-full h-full object-cover" 
              />
            </div>
            
            <span className="font-medium text-white">{postData.author}</span>
            <span className="opacity-40">•</span>
            <span>{postData.date}</span>
            <span className="opacity-40">•</span>
            <span>{postData.time}</span>
            <span className="opacity-40">•</span>
            <span>{postData.comments}</span>
          </div>

        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/50 via-black/10 to-transparent pointer-events-none z-0" />
    </section>
    <SingleBlogPostDetail/>
    <BlogCommentsSection/>
    <Footer/>
    </>
  );
}
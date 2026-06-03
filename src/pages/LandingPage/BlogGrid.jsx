import React from 'react';
import image from "../../assets/Feature Image.png"
import image1 from "../../assets/Feature Image (1).png"

export default function BlogGrid() {
  const blogPosts = [
    {
      id: 1,
      image: image,
      tag: "Fashion",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150",
      author: "Julie Christie",
      date: "October 17, 2021",
      time: "3:33 pm",
      commentsCount: "2 comments",
      title: "Fruit and vegetables and protection against diseases",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
      id: 2,
      image: image1,
      tag: "Fashion",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
      author: "Dianne Russell",
      date: "October 17, 2021",
      time: "3:33 pm",
      commentsCount: "2 comments",
      title: "Asparagus Spring Salad with Rocket, Goat's Cheese",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    }
  ];

  return (
    <section className="bg-white text-[#233002] py-20 px-6 sm:px-12 lg:px-16 font-serif">
      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {blogPosts.map((post) => (
            <article key={post.id} className="group flex flex-col space-y-6">
              
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500 ease-out"
                />
                <span className="absolute top-4 right-4 bg-[#5C6E1E] text-white font-serif text-xs px-5 py-1.5 tracking-wider">
                  {post.tag}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-[11px] sm:text-xs text-[#233002]/70 font-light tracking-wide">
                <div className="w-7 h-7 rounded-full overflow-hidden">
                  <img src={post.avatar} alt={post.author} className="w-full h-full object-cover" />
                </div>
                <span className="font-normal text-[#233002]">{post.author}</span>
                <span>•</span>
                <span>{post.date}</span>
                <span>•</span>
                <span>{post.time}</span>
                <span>•</span>
                <span>{post.commentsCount}</span>
              </div>

              <h3 className="text-start font-serif text-2xl sm:text-3xl lg:text-[34px] font-normal leading-tight tracking-tight max-w-xl group-hover:text-[#5C6E1E] transition-colors duration-200">
                {post.title}
              </h3>

              <div className="w-full border-t border-dashed border-[#233002]/30 pt-2"></div>

              <p className="text-start text-[#233002]/60 font-light text-sm sm:text-base max-w-md leading-relaxed">
                {post.description}
              </p>

              <div className="flex pt-2">
                <a 
                  href={`#blog-${post.id}`} 
                  className="text-start inline-flex items-center space-x-2 font-serif font-normal text-sm md:text-base border-b border-transparent hover:border-[#233002] transition-all pb-1 group/btn"
                >
                  <span className='text-start'>Read More</span>
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    strokeWidth={1.8} 
                    stroke="currentColor" 
                    className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </a>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
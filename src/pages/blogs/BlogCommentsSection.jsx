import React, { useState } from 'react';
import { toast } from "react-toastify";


export default function BlogCommentsSection() {
  const [commentsList, setCommentsList] = useState([
    {
      id: 1,
      author: "Leslie Alexander",
      date: "March 12, 2020, 7:08 pm",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibust imperdiet.",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80",
      isReply: false
    },
    {
      id: 2,
      author: "Jenifier Lopez",
      date: "March 12, 2020, 7:08 pm",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibust imperdiet.",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100&q=80",
      isReply: false // Indented layout nesting flag
    },
    {
      id: 3,
      author: "Jane Cooper",
      date: "March 12, 2020, 7:08 pm",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibust imperdiet.",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&h=100&q=80",
      isReply: false
    },
    {
      id: 4,
      author: "Jenny Wilson",
      date: "March 12, 2020, 7:08 pm",
      content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Purus lorem id penatibust imperdiet.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80",
      isReply: false
    }
  ]);

  const [formData, setFormData] = useState({
    comment: '',
    name: '',
    email: '',
    website: ''
  });

  const [replyTarget, setReplyTarget] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitComment = (e) => {
    e.preventDefault();
    if (!formData.comment.trim() || !formData.name.trim() || !formData.email.trim()) {
      alert("Please fill in all mandatory fields (*)");
      return;
    }

    const newCommentObj = {
      id: Date.now(),
      author: formData.name,
      date: new Date().toLocaleString('en-US', { month: 'long', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }).replace("at", ","),
      content: formData.comment,
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80", // Standard generated generic avatar
      isReply: replyTarget !== null
    };

    setCommentsList(prev => [...prev, newCommentObj]);
    setFormData({ comment: '', name: '', email: '', website: '' }); // Clear inputs
    setReplyTarget(null); // Reset reply chain tracking
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-[#233000] font-serif antialiased bg-white selection:bg-[#233000] selection:text-white">
      
    
      <h2 className="text-2xl sm:text-3xl font-normal text-center mb-12 tracking-wide text-neutral-900">
        {commentsList.length} Comments
      </h2>


      <div className="space-y-6 sm:space-y-8">
        {commentsList.map((item) => (
          <div 
            key={item.id} 
            className={`flex items-start gap-4 transition-all duration-300 ${item.isReply ? 'ml-10 sm:ml-16 bg-neutral-50/50 p-3 sm:p-4 rounded-sm' : ''}`}
          >
         
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden shrink-0 bg-neutral-100 border border-neutral-200">
              <img 
                src={item.avatar} 
                alt={`${item.author} avatar`} 
                className="w-full h-full object-cover" 
              />
            </div>

      
            <div className="flex-1 space-y-1.5 text-left">
              <div className="flex justify-between items-baseline">
                <h4 className="font-serif font-bold text-sm sm:text-base text-neutral-900 leading-none">
                  {item.author}
                </h4>
                <button 
                  onClick={() => setReplyTarget(item.author)}
                  className="font-serif text-xs sm:text-sm font-semibold tracking-wide text-neutral-900 hover:text-[#5B6E1E] transition-colors focus:outline-none"
                >
                  Reply
                </button>
              </div>
              
              <p className="font-serif text-xs text-neutral-400 font-light tracking-wide">
                {item.date}
              </p>
              
              <p className="font-serif text-xs sm:text-sm text-neutral-600 leading-relaxed pt-1">
                {item.content}
              </p>
            </div>
          </div>
        ))}
      </div>

     
      <div className="w-full border-b border-dotted border-neutral-400/80 my-16 sm:my-20" />

   
      <div className="space-y-10 text-left">
        <div className="text-center space-y-1">
          <h3 className="text-2xl font-normal tracking-wide text-neutral-900">
            Leave a Reply
          </h3>
          {replyTarget && (
            <p className="font-serif text-xs text-[#5B6E1E] flex justify-center items-center gap-2">
              Replying to <span className="font-bold">{replyTarget}</span>
              <button onClick={() => setReplyTarget(null)} className="text-neutral-400 hover:text-red-500 underline font-normal cursor-pointer">Cancel</button>
            </p>
          )}
        </div>

        <form onSubmit={handleSubmitComment} className="space-y-6 max-w-3xl mx-auto">
          
    
          <div className="space-y-2">
            <label htmlFor="comment" className="block font-serif font-semibold text-xs sm:text-sm text-neutral-900">
              Comment
            </label>
            <textarea
              id="comment"
              name="comment"
              rows={8}
              value={formData.comment}
              onChange={handleInputChange}
              className="w-full border border-neutral-900 px-4 py-3 font-serif text-sm focus:outline-none focus:ring-1 focus:ring-neutral-900 transition-shadow resize-none bg-transparent"
              required
            />
          </div>

       
          <div className="space-y-2">
            <label htmlFor="name" className="block font-serif font-semibold text-xs sm:text-sm text-neutral-900">
              Name*
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full border border-neutral-900 px-4 py-3 font-serif text-sm focus:outline-none focus:ring-1 focus:ring-neutral-900 transition-shadow bg-transparent"
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="block font-serif font-semibold text-xs sm:text-sm text-neutral-900">
              Email*
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full border border-neutral-900 px-4 py-3 font-serif text-sm focus:outline-none focus:ring-1 focus:ring-neutral-900 transition-shadow bg-transparent"
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="website" className="block font-serif font-semibold text-xs sm:text-sm text-neutral-900">
              Website
            </label>
            <input
              type="url"
              id="website"
              name="website"
              value={formData.website}
              onChange={handleInputChange}
              className="w-full border border-neutral-900 px-4 py-3 font-serif text-sm focus:outline-none focus:ring-1 focus:ring-neutral-900 transition-shadow bg-transparent"
            />
          </div>

          <div className="pt-4">
            <button
            onClick={()=>toast.success("Comment Posted Successful!")}
              type="submit"
              className="border border-neutral-900 bg-white text-neutral-900 font-serif text-sm sm:text-base font-normal px-8 py-3.5 hover:bg-neutral-900 hover:text-white transition-all duration-300 transform active:scale-[0.99]"
            >
              Post Comment
            </button>
          </div>

        </form>
      </div>

    </div>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Star } from 'lucide-react';

const BlogCard = ({ post, index }) => {
  // Normalize data from DB (snake_case) or Static (camelCase)
  const image = post.image_url || post.image;
  const streamingService = post.streaming_service || post.streamingService;
  const category = post.category;
  const rating = post.rating;
  const title = post.title;
  const excerpt = post.excerpt;
  const date = new Date(post.created_at || post.date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
  });
  const readTime = post.read_time || post.readTime || '5 min read';

  // Helper to determine color based on streaming service
  const getServiceColor = (service) => {
    const colors = {
      'Netflix': 'text-red-500 border-red-500/20 bg-red-500/10',
      'HBO Max': 'text-purple-500 border-purple-500/20 bg-purple-500/10',
      'Disney+': 'text-blue-500 border-blue-500/20 bg-blue-500/10',
      'Prime Video': 'text-sky-500 border-sky-500/20 bg-sky-500/10',
      'Hulu': 'text-green-500 border-green-500/20 bg-green-500/10',
      'Warner Bros': 'text-yellow-500 border-yellow-500/20 bg-yellow-500/10',
    };
    return colors[service] || 'text-gray-400 border-gray-500/20 bg-gray-500/10';
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ delay: index * 0.1 }}
      className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden hover:border-red-500/30 transition-all group hover:-translate-y-1 h-full flex flex-col"
    >
      <div className="relative aspect-video overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4 z-20 flex gap-2">
            {streamingService && (
                <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wider border backdrop-blur-sm ${getServiceColor(streamingService)}`}>
                    {streamingService}
                </span>
            )}
            <span className="px-2 py-1 rounded text-xs font-bold uppercase tracking-wider bg-neutral-900/80 border border-neutral-700 text-white backdrop-blur-sm">
                {category}
            </span>
        </div>
        {category === 'Review' && rating && (
          <div className="absolute bottom-4 right-4 z-20 flex items-center gap-1 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-full border border-yellow-500/30">
            <Star size={14} className="text-yellow-500 fill-yellow-500" />
            <span className="text-yellow-500 font-bold text-sm">{rating}/5</span>
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
          <span>{date}</span>
          <span>•</span>
          <div className="flex items-center gap-1">
            <Clock size={12} />
            <span>{readTime}</span>
          </div>
        </div>

        <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-red-500 transition-colors">
          {title}
        </h3>
        
        <p className="text-gray-400 text-sm line-clamp-3 mb-4 flex-grow">
          {excerpt}
        </p>
        
        <div className="pt-4 border-t border-neutral-800 mt-auto">
           <button className="text-sm font-semibold text-white hover:text-red-500 transition-colors flex items-center gap-1">
             Read Article →
           </button>
        </div>
      </div>
    </motion.article>
  );
};

export default BlogCard;

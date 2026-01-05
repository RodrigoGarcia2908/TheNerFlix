
import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const navigate = useNavigate();

  const handleScrollToLatestPosts = () => {
    const latestPostsSection = document.getElementById('latest-posts');
    if (latestPostsSection) {
      latestPostsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigateToReviews = () => {
    navigate('/reviews');
  };

  const handleNavigateToNews = () => {
    navigate('/news');
  };

  return (
    <section className="relative py-20 px-4 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-b from-red-950/20 to-black pointer-events-none" />
      
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-full px-4 py-2 mb-6">
            <Sparkles size={16} className="text-red-500" />
            <span className="text-red-500 text-sm font-semibold">YOUR NERD CULTURE HUB</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
            Welcome to <span className="text-red-500">TheNerdFlix</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
            Dive deep into the world of streaming content, from Netflix originals to HBO Max exclusives. 
            Your ultimate guide to movies, series, and documentaries.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={handleScrollToLatestPosts}
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition-all cursor-pointer"
            >
              Latest Posts
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={handleNavigateToReviews}
              className="bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-lg font-semibold border border-white/20 transition-all cursor-pointer"
            >
              Explore Reviews
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={handleNavigateToNews}
              className="bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-lg font-semibold border border-white/20 transition-all cursor-pointer"
            >
              Explore News
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

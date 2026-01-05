
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Tv, Film, Sparkles, Search, Star } from 'lucide-react';
import BlogCard from '@/components/BlogCard';
import FilterTabs from '@/components/FilterTabs';

const ContentGrid = ({ initialPosts, title, showRatingFilter = false, id }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    streaming: [],
    genre: [],
    type: [],
    rating: []
  });

  const handleFilterChange = (category, value) => {
    setFilters(prev => {
      const currentCategory = prev[category] || [];
      const isSelected = currentCategory.includes(value);
      
      if (isSelected) {
        return {
          ...prev,
          [category]: currentCategory.filter(item => item !== value)
        };
      } else {
        return {
          ...prev,
          [category]: [...currentCategory, value]
        };
      }
    });
  };

  const clearCategory = (category) => {
    setFilters(prev => ({
      ...prev,
      [category]: []
    }));
  };

  const clearAllFilters = () => {
    setFilters({
      streaming: [],
      genre: [],
      type: [],
      rating: []
    });
    setSearchTerm('');
  };

  const removeFilter = (category, value) => {
    setFilters(prev => ({
      ...prev,
      [category]: prev[category].filter(item => item !== value)
    }));
  };

  const filteredPosts = initialPosts.filter(post => {
    // Normalize data access for both static and DB sources
    const pStreaming = post.streaming_service || post.streamingService;
    const pGenre = post.genre;
    const pType = post.content_type || post.contentType;
    const pRating = post.rating?.toString(); // Ensure string comparison if filter is string
    const pTitle = post.title || '';
    const pExcerpt = post.excerpt || '';

    const matchesStreaming = filters.streaming.length === 0 || filters.streaming.includes(pStreaming);
    const matchesGenre = filters.genre.length === 0 || filters.genre.includes(pGenre);
    const matchesType = filters.type.length === 0 || filters.type.includes(pType);
    // Rating filter usually stores values like '5', '4'. Ensure type safety.
    const matchesRating = !showRatingFilter || filters.rating.length === 0 || filters.rating.includes(pRating);
    
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch = searchTerm === '' || 
      pTitle.toLowerCase().includes(searchLower) ||
      pExcerpt.toLowerCase().includes(searchLower);

    return matchesStreaming && matchesGenre && matchesType && matchesRating && matchesSearch;
  });

  const activeFilterCount = filters.streaming.length + filters.genre.length + filters.type.length + (showRatingFilter ? filters.rating.length : 0);

  return (
    <section className="py-16 px-4 bg-black" id={id}>
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-white mb-2">{title}</h2>
            <p className="text-gray-400 text-lg">Browse our latest content.</p>
          </motion.div>

          <div className="flex flex-col sm:flex-row gap-4 items-center w-full md:w-auto">
            {/* Search Bar */}
            <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
                <input
                    type="text"
                    placeholder="Search..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-neutral-900 border border-neutral-800 rounded-full text-white placeholder:text-gray-500 focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all"
                />
            </div>

            <AnimatePresence>
                {activeFilterCount > 0 && (
                <motion.button
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    onClick={clearAllFilters}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-600/10 hover:bg-red-600/20 text-red-500 border border-red-600/20 transition-all font-medium text-sm whitespace-nowrap"
                >
                    <span>Clear {activeFilterCount} Filter{activeFilterCount !== 1 ? 's' : ''}</span>
                    <X size={14} />
                </motion.button>
                )}
            </AnimatePresence>
          </div>
        </div>

        <FilterTabs 
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearCategory={clearCategory}
          showRating={showRatingFilter}
        />

        {/* Active Filters Display Panel */}
        <AnimatePresence>
          {activeFilterCount > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-6 flex flex-wrap gap-2 items-center"
            >
              <span className="text-gray-400 text-sm mr-2">Active Filters:</span>
              
              {filters.streaming.map(filter => (
                <motion.button
                  key={`streaming-${filter}`}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => removeFilter('streaming', filter)}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-800 text-gray-200 border border-neutral-700 text-xs hover:bg-neutral-700 hover:text-white hover:border-red-500/50 transition-colors group"
                >
                  <Tv size={12} className="text-red-500 group-hover:text-red-400" />
                  {filter}
                  <X size={12} className="text-gray-500 group-hover:text-white ml-1" />
                </motion.button>
              ))}

              {filters.genre.map(filter => (
                <motion.button
                  key={`genre-${filter}`}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => removeFilter('genre', filter)}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-800 text-gray-200 border border-neutral-700 text-xs hover:bg-neutral-700 hover:text-white hover:border-red-500/50 transition-colors group"
                >
                  <Sparkles size={12} className="text-red-500 group-hover:text-red-400" />
                  {filter}
                  <X size={12} className="text-gray-500 group-hover:text-white ml-1" />
                </motion.button>
              ))}

              {filters.type.map(filter => (
                <motion.button
                  key={`type-${filter}`}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => removeFilter('type', filter)}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-800 text-gray-200 border border-neutral-700 text-xs hover:bg-neutral-700 hover:text-white hover:border-red-500/50 transition-colors group"
                >
                  <Film size={12} className="text-red-500 group-hover:text-red-400" />
                  {filter}
                  <X size={12} className="text-gray-500 group-hover:text-white ml-1" />
                </motion.button>
              ))}

            {showRatingFilter && filters.rating.map(filter => (
                <motion.button
                  key={`rating-${filter}`}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => removeFilter('rating', filter)}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-800 text-gray-200 border border-neutral-700 text-xs hover:bg-neutral-700 hover:text-white hover:border-red-500/50 transition-colors group"
                >
                  <Star size={12} className="text-yellow-500 group-hover:text-yellow-400" />
                  {filter} Stars
                  <X size={12} className="text-gray-500 group-hover:text-white ml-1" />
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, index) => (
              <BlogCard key={post.id || index} post={post} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredPosts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 bg-neutral-900/50 rounded-lg border border-neutral-800 mt-8"
          >
            <p className="text-gray-400 text-xl font-medium">No posts match your selected combination.</p>
            <button 
              onClick={clearAllFilters}
              className="mt-4 text-red-500 hover:text-red-400 font-semibold underline underline-offset-4"
            >
              Clear all filters
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ContentGrid;

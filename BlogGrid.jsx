
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Tv, Film, Sparkles } from 'lucide-react';
import BlogCard from '@/components/BlogCard';
import FilterTabs from '@/components/FilterTabs';

const blogPosts = [
  {
    id: 1,
    title: "Stranger Things Season 5: Everything We Know So Far",
    excerpt: "The Duffer Brothers' sci-fi horror masterpiece is coming to an epic conclusion. Here's what to expect from the final season.",
    image: "Stranger Things poster with neon lights and retro 80s aesthetic",
    streamingService: "Netflix",
    genre: "Sci-Fi",
    contentType: "Series",
    readTime: "5 min read",
    date: "Dec 28, 2025"
  },
  {
    id: 2,
    title: "The Last of Us Part II Adaptation: HBO's Next Big Hit?",
    excerpt: "Following the massive success of Season 1, HBO is gearing up for the darker, more complex second season.",
    image: "Post-apocalyptic cityscape with overgrown vegetation",
    streamingService: "HBO Max",
    genre: "Drama",
    contentType: "Series",
    readTime: "7 min read",
    date: "Dec 27, 2025"
  },
  {
    id: 3,
    title: "Dune: Part Three - Denis Villeneuve's Vision Continues",
    excerpt: "Warner Bros confirms the final chapter of the Dune trilogy. Paul Atreides' journey reaches its stunning conclusion.",
    image: "Desert planet landscape with massive sandworm",
    streamingService: "Warner Bros",
    genre: "Sci-Fi",
    contentType: "Movie",
    readTime: "6 min read",
    date: "Dec 26, 2025"
  },
  {
    id: 4,
    title: "The Bear Season 3: Culinary Excellence Returns",
    excerpt: "The critically acclaimed dramedy returns with more kitchen chaos, family drama, and mouth-watering dishes.",
    image: "Professional kitchen with chefs working in organized chaos",
    streamingService: "Hulu",
    genre: "Drama",
    contentType: "Series",
    readTime: "4 min read",
    date: "Dec 25, 2025"
  },
  {
    id: 5,
    title: "Marvel's Thunderbolts: The Anti-Heroes We Deserve",
    excerpt: "Disney+ brings together Marvel's most morally ambiguous characters for an explosive new series.",
    image: "Group of anti-hero characters in dramatic poses",
    streamingService: "Disney+",
    genre: "Action",
    contentType: "Series",
    readTime: "8 min read",
    date: "Dec 24, 2025"
  },
  {
    id: 6,
    title: "Avatar: The Last Airbender - Live Action Review",
    excerpt: "Netflix's ambitious adaptation finally gets it right. A faithful recreation that honors the animated masterpiece.",
    image: "Avatar characters with elemental powers in action",
    streamingService: "Netflix",
    genre: "Fantasy",
    contentType: "Series",
    readTime: "10 min read",
    date: "Dec 23, 2025"
  },
  {
    id: 7,
    title: "The Mandalorian & Grogu: The Movie Event",
    excerpt: "Din Djarin and Baby Yoda make the leap to the big screen in this highly anticipated Star Wars feature film.",
    image: "Mandalorian with Baby Yoda in spacecraft cockpit",
    streamingService: "Disney+",
    genre: "Sci-Fi",
    contentType: "Movie",
    readTime: "6 min read",
    date: "Dec 22, 2025"
  },
  {
    id: 8,
    title: "True Detective: Night Country - Mystery in Alaska",
    excerpt: "HBO's anthology series returns with Jodie Foster leading an investigation in the Arctic darkness.",
    image: "Dark Alaskan landscape with northern lights",
    streamingService: "HBO Max",
    genre: "Mystery",
    contentType: "Series",
    readTime: "7 min read",
    date: "Dec 21, 2025"
  },
  {
    id: 9,
    title: "One Piece Live Action Season 2: Going Merry Sails Again",
    excerpt: "Netflix doubles down on their anime adaptation success with an even bigger budget for the Straw Hat crew.",
    image: "Pirate ship sailing on stormy seas with crew members",
    streamingService: "Netflix",
    genre: "Adventure",
    contentType: "Series",
    readTime: "5 min read",
    date: "Dec 20, 2025"
  }
];

const BlogGrid = () => {
  const [filters, setFilters] = useState({
    streaming: [],
    genre: [],
    type: []
  });

  const handleFilterChange = (category, value) => {
    setFilters(prev => {
      const currentCategory = prev[category];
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
      type: []
    });
  };

  const removeFilter = (category, value) => {
    setFilters(prev => ({
      ...prev,
      [category]: prev[category].filter(item => item !== value)
    }));
  };

  const filteredPosts = blogPosts.filter(post => {
    const matchesStreaming = filters.streaming.length === 0 || filters.streaming.includes(post.streamingService);
    const matchesGenre = filters.genre.length === 0 || filters.genre.includes(post.genre);
    const matchesType = filters.type.length === 0 || filters.type.includes(post.contentType);
    return matchesStreaming && matchesGenre && matchesType;
  });

  const activeFilterCount = filters.streaming.length + filters.genre.length + filters.type.length;

  return (
    <section className="py-16 px-4 bg-black">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-white mb-2">Latest Posts</h2>
            <p className="text-gray-400 text-lg">Filter by multiple categories to find exactly what you want.</p>
          </motion.div>

          <AnimatePresence>
            {activeFilterCount > 0 && (
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onClick={clearAllFilters}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-red-600/10 hover:bg-red-600/20 text-red-500 border border-red-600/20 transition-all font-medium text-sm self-start md:self-auto"
              >
                <span>Clear {activeFilterCount} Filter{activeFilterCount !== 1 ? 's' : ''}</span>
                <X size={14} />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        <FilterTabs 
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearCategory={clearCategory}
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
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, index) => (
              <BlogCard key={post.id} post={post} index={index} />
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

export default BlogGrid;


import React from 'react';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Tv, Film, Sparkles, Star } from 'lucide-react';
import { streamingServices, genres, contentTypes, ratings } from '@/lib/data';

const FilterTabs = ({ filters, onFilterChange, onClearCategory, showRating = false }) => {
  // Helper to check if a value is selected
  const isSelected = (category, value) => filters[category].includes(value);

  // Helper to check if a category has any active filters
  const hasActiveFilters = (category) => filters[category].length > 0;

  return (
    <Tabs defaultValue="streaming" className="w-full">
      <TabsList className="bg-neutral-900 border border-red-900/20 p-1 mb-6 w-full md:w-auto overflow-x-auto overflow-y-hidden justify-start md:justify-center">
        <TabsTrigger 
          value="streaming" 
          className="data-[state=active]:bg-red-600 data-[state=active]:text-white flex items-center gap-2 relative min-w-fit"
        >
          <Tv size={16} />
          <span className="hidden sm:inline">Streaming Service</span>
          <span className="sm:hidden">Service</span>
          {hasActiveFilters('streaming') && (
            <span className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-red-600 text-[10px] font-bold">
              {filters.streaming.length}
            </span>
          )}
        </TabsTrigger>
        <TabsTrigger 
          value="genre"
          className="data-[state=active]:bg-red-600 data-[state=active]:text-white flex items-center gap-2 relative min-w-fit"
        >
          <Sparkles size={16} />
          Genre
          {hasActiveFilters('genre') && (
            <span className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-red-600 text-[10px] font-bold">
              {filters.genre.length}
            </span>
          )}
        </TabsTrigger>
        <TabsTrigger 
          value="type"
          className="data-[state=active]:bg-red-600 data-[state=active]:text-white flex items-center gap-2 relative min-w-fit"
        >
          <Film size={16} />
          Type
          {hasActiveFilters('type') && (
            <span className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-red-600 text-[10px] font-bold">
              {filters.type.length}
            </span>
          )}
        </TabsTrigger>
        {showRating && (
          <TabsTrigger 
            value="rating"
            className="data-[state=active]:bg-red-600 data-[state=active]:text-white flex items-center gap-2 relative min-w-fit"
          >
            <Star size={16} />
            Rating
            {hasActiveFilters('rating') && (
              <span className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-red-600 text-[10px] font-bold">
                {filters.rating.length}
              </span>
            )}
          </TabsTrigger>
        )}
      </TabsList>

      {/* Streaming Content */}
      <TabsContent value="streaming" className="mt-0 focus-visible:ring-0">
        <div className="flex flex-wrap gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onClearCategory('streaming')}
            className={`px-4 py-2 rounded-full font-medium transition-all ${
              !hasActiveFilters('streaming')
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/50'
                : 'bg-neutral-900 text-gray-300 hover:bg-neutral-800 border border-red-900/20'
            }`}
          >
            All Services
          </motion.button>
          {streamingServices.map((service) => (
            <motion.button
              key={service.value}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onFilterChange('streaming', service.value)}
              className={`px-4 py-2 rounded-full font-medium transition-all ${
                isSelected('streaming', service.value)
                  ? 'bg-white text-red-600 border border-white font-bold'
                  : 'bg-neutral-900 text-gray-300 hover:bg-neutral-800 border border-red-900/20'
              }`}
            >
              {service.name}
            </motion.button>
          ))}
        </div>
      </TabsContent>

      {/* Genre Content */}
      <TabsContent value="genre" className="mt-0 focus-visible:ring-0">
        <div className="flex flex-wrap gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onClearCategory('genre')}
            className={`px-4 py-2 rounded-full font-medium transition-all ${
              !hasActiveFilters('genre')
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/50'
                : 'bg-neutral-900 text-gray-300 hover:bg-neutral-800 border border-red-900/20'
            }`}
          >
            All Genres
          </motion.button>
          {genres.map((genre) => (
            <motion.button
              key={genre.value}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onFilterChange('genre', genre.value)}
              className={`px-4 py-2 rounded-full font-medium transition-all ${
                isSelected('genre', genre.value)
                  ? 'bg-white text-red-600 border border-white font-bold'
                  : 'bg-neutral-900 text-gray-300 hover:bg-neutral-800 border border-red-900/20'
              }`}
            >
              {genre.name}
            </motion.button>
          ))}
        </div>
      </TabsContent>

      {/* Type Content */}
      <TabsContent value="type" className="mt-0 focus-visible:ring-0">
        <div className="flex flex-wrap gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onClearCategory('type')}
            className={`px-4 py-2 rounded-full font-medium transition-all ${
              !hasActiveFilters('type')
                ? 'bg-red-600 text-white shadow-lg shadow-red-600/50'
                : 'bg-neutral-900 text-gray-300 hover:bg-neutral-800 border border-red-900/20'
            }`}
          >
            All Types
          </motion.button>
          {contentTypes.map((type) => (
            <motion.button
              key={type.value}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onFilterChange('type', type.value)}
              className={`px-4 py-2 rounded-full font-medium transition-all ${
                isSelected('type', type.value)
                  ? 'bg-white text-red-600 border border-white font-bold'
                  : 'bg-neutral-900 text-gray-300 hover:bg-neutral-800 border border-red-900/20'
              }`}
            >
              {type.name}
            </motion.button>
          ))}
        </div>
      </TabsContent>

      {/* Rating Content */}
      {showRating && (
        <TabsContent value="rating" className="mt-0 focus-visible:ring-0">
          <div className="flex flex-wrap gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onClearCategory('rating')}
              className={`px-4 py-2 rounded-full font-medium transition-all ${
                !hasActiveFilters('rating')
                  ? 'bg-red-600 text-white shadow-lg shadow-red-600/50'
                  : 'bg-neutral-900 text-gray-300 hover:bg-neutral-800 border border-red-900/20'
              }`}
            >
              Any Rating
            </motion.button>
            {ratings.map((rating) => (
              <motion.button
                key={rating.value}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onFilterChange('rating', rating.value)}
                className={`px-4 py-2 rounded-full font-medium transition-all ${
                  isSelected('rating', rating.value)
                    ? 'bg-white text-red-600 border border-white font-bold'
                    : 'bg-neutral-900 text-gray-300 hover:bg-neutral-800 border border-red-900/20'
                }`}
              >
                {rating.name}
              </motion.button>
            ))}
          </div>
        </TabsContent>
      )}
    </Tabs>
  );
};

export default FilterTabs;

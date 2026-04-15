import { useState, useEffect } from 'react';
import { Play, Info } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = ({ movie }) => {
  if (!movie) return <div className="h-[70vh] w-full bg-zinc-900 animate-pulse"></div>;

  return (
    <div className="relative h-[80vh] w-full">
      <div className="absolute w-full h-full">
        <img 
          src={movie.backdrop || movie.poster} 
          alt={movie.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent"></div>
      </div>
      
      <div className="absolute top-[30%] md:top-[40%] px-4 md:px-12 w-full md:w-1/2">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-black mb-4 drop-shadow-2xl"
        >
          {movie.title}
        </motion.h1>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center gap-4 text-sm font-semibold text-gray-300 mb-6"
        >
          <span className="text-green-500">{movie.rating * 10}% Match</span>
          <span>{movie.duration}m</span>
          <span className="border border-gray-600 px-1 text-xs">{movie.genre}</span>
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-gray-300 text-sm md:text-lg mb-8 line-clamp-3 md:line-clamp-4 max-w-2xl font-medium drop-shadow-md"
        >
          {movie.description}
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex gap-4 mt-6"
        >
          <button className="flex items-center gap-2 bg-white text-black px-6 py-2.5 md:py-3.5 rounded font-extrabold hover:bg-gray-200 hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,255,255,0.4)]">
            <Play className="w-5 h-5 fill-current" /> Play Trailer
          </button>
          <button className="flex items-center gap-2 bg-gray-500/40 text-white px-6 py-2.5 md:py-3.5 rounded font-extrabold hover:bg-gray-500/60 hover:scale-105 transition-all backdrop-blur-md border border-white/20">
            <Info className="w-5 h-5" /> More Info
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;

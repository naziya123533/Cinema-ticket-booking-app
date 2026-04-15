import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Popcorn } from 'lucide-react';
import api from '../utils/api';
import MovieCard from '../components/MovieCard';

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Now Showing', 'Upcoming', 'Popular'];

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const { data } = await api.get('/movies');
        // If the database has fewer than 10 movies, we can mock a few additions for a rich grid layout
        let fetchedMovies = data || [];
        
        if (fetchedMovies.length < 10) {
          const mockMovies = Array(15 - fetchedMovies.length).fill(null).map((_, i) => ({
            _id: `mock-${i + 100}`,
            title: `Cinematic Masterpiece ${i + 1}`,
            genre: ['Action', 'Comedy', 'Thriller', 'Drama'][Math.floor(Math.random() * 4)],
            rating: (Math.random() * 2 + 3).toFixed(1), // 3.0 to 5.0
            poster: `https://picsum.photos/seed/${i + 1}/500/750`,
            backdrop: `https://picsum.photos/seed/${i + 10}/1920/1080`
          }));
          fetchedMovies = [...fetchedMovies, ...mockMovies];
        }
        
        setMovies(fetchedMovies);
      } catch (error) {
        console.error('Failed to fetch movies:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchMovies();
  }, []);

  // Filter Logic
  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase());
    
    // In a real app 'Now Showing', etc. would be based on movie status or release date.
    // For demonstration, we map specific criteria or random logic based on category
    let matchesCategory = true;
    if (activeCategory === 'Now Showing') matchesCategory = movie.rating >= 4.0;
    if (activeCategory === 'Upcoming') matchesCategory = movie.rating < 4.0;
    if (activeCategory === 'Popular') matchesCategory = movie.rating >= 4.5;
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-[#050505] min-h-screen pt-24 pb-20 text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-12">
        {/* Header and Search */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-4xl md:text-5xl font-black mb-2 text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-500 flex items-center gap-3">
              <Popcorn className="w-10 h-10 text-pink-500" /> Discover Movies
            </h1>
            <p className="text-gray-400 font-medium">Explore our curated list of cinematic experiences.</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            className="w-full md:w-auto relative"
          >
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="w-5 h-5 text-gray-400 group-focus-within:text-pink-500 transition-colors" />
              </div>
              <input
                type="text"
                placeholder="Search movies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full md:w-80 bg-white/5 border border-white/10 rounded-full py-3 pr-4 pl-12 text-white placeholder-gray-500 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all backdrop-blur-md shadow-[0_0_15px_rgba(236,72,153,0.1)] focus:shadow-[0_0_20px_rgba(236,72,153,0.3)]"
              />
            </div>
          </motion.div>
        </div>

        {/* Categories */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`whitespace-nowrap px-6 py-2.5 rounded-full font-bold transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-[0_0_20px_rgba(219,39,119,0.4)] scale-105'
                  : 'bg-white/5 text-gray-400 border border-white/5 hover:bg-white/10 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Grid or Empty State */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-16 h-16 border-t-4 border-pink-500 border-solid rounded-full animate-spin shadow-[0_0_20px_rgba(236,72,153,0.5)]"></div>
          </div>
        ) : filteredMovies.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="flex flex-col justify-center items-center h-64 text-center bg-white/5 rounded-2xl border border-white/10 backdrop-blur-md"
          >
            <Popcorn className="w-16 h-16 text-gray-600 mb-4" />
            <h3 className="text-2xl font-bold text-gray-300 mb-2">No Movies Found</h3>
            <p className="text-gray-500">Try adjusting your search or category filter.</p>
          </motion.div>
        ) : (
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.1 }
              }
            }}
          >
            <AnimatePresence>
              {filteredMovies.map((movie) => (
                <motion.div 
                  key={movie._id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                >
                  <MovieCard movie={movie} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Movies;
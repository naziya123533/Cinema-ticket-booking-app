import { useState, useEffect } from 'react';
import { Search, Play } from 'lucide-react';
import api from '../utils/api';
import MovieCard from '../components/MovieCard';
import { motion, AnimatePresence } from 'framer-motion';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [loading, setLoading] = useState(true);

  const getMockMovies = () => [
    { _id: 'mock-1', title: 'Avengers: Endgame', rating: 9.5, duration: 180, genre: 'Action/Sci-Fi', 
      poster: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=500&h=750&fit=crop', 
      backdrop: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=1920&h=1080&fit=crop', 
      description: 'The epic conclusion to the Infinity Saga. The remaining Avengers assemble once more in order to reverse Thanos\' actions and restore balance to the universe.' },
    { _id: 'mock-2', title: 'Inception', rating: 8.8, duration: 148, genre: 'Sci-Fi/Thriller', 
      poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&h=750&fit=crop', 
      backdrop: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1920&h=1080&fit=crop', 
      description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.' },
    { _id: 'mock-3', title: 'Interstellar', rating: 8.6, duration: 169, genre: 'Sci-Fi/Drama', 
      poster: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=500&h=750&fit=crop', 
      backdrop: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1920&h=1080&fit=crop', 
      description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.' },
    { _id: 'mock-4', title: 'The Dark Knight', rating: 9.0, duration: 152, genre: 'Action/Crime', 
      poster: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500&h=750&fit=crop', 
      backdrop: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=1920&h=1080&fit=crop', 
      description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.' }
  ];

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const { data } = await api.get('/movies');
        if (data && data.length > 0) {
          setMovies(data);
        } else {
          setMovies(getMockMovies());
        }
      } catch (error) {
        console.error('Error fetching movies', error);
        setMovies(getMockMovies());
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  // Filter logic
  const searchResults = movies.filter(m => m.title.toLowerCase().includes(searchQuery.toLowerCase()));
  
  // Example categories
  const nowShowing = movies.slice(0, 6);
  const popular = [...movies].sort((a,b) => b.rating - a.rating).slice(0, 6);
  const upcoming = movies.filter(m => m.rating < 8.5).slice(0, 6);

  if (loading) {
    return (
      <div className="h-screen w-full flex justify-center items-center bg-[#050505]">
        <div className="w-16 h-16 border-t-4 border-pink-500 border-solid rounded-full animate-spin"></div>
      </div>
    );
  }

  const featuredMovie = movies.length > 0 ? movies[0] : null;

  return (
    <div className="bg-[#050505] text-white min-h-screen pb-20 relative overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-purple-900/20 blur-[150px] rounded-full pointer-events-none"></div>

      {/* Hero Section */}
      <div className="relative h-[80vh] w-full flex items-center justify-center">
        {featuredMovie && (
          <div className="absolute inset-0">
            <img src={featuredMovie.backdrop} alt={featuredMovie.title} className="w-full h-full object-cover opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent"></div>
          </div>
        )}
        
        <div className="relative z-10 text-center px-4 max-w-4xl pt-20">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-8xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 drop-shadow-2xl"
          >
            {featuredMovie ? featuredMovie.title : "CINEMAPP"}
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}
            className="text-xl md:text-3xl font-light text-pink-400 mb-8 drop-shadow-[0_0_10px_rgba(236,72,153,0.8)]"
          >
            "Book Your Movie Experience Now"
          </motion.p>
          <motion.button 
            initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
            onClick={() => {
               if (featuredMovie) window.location.href = `/movie/${featuredMovie._id}`;
            }}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-10 py-4 rounded-full font-black text-xl hover:scale-105 transition-all shadow-[0_0_20px_rgba(219,39,119,0.5)] flex items-center gap-2 mx-auto"
          >
            <Play className="w-6 h-6 fill-current" /> Book Now
          </motion.button>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 md:px-12 relative z-10 -mt-10">
        
        {/* Dynamic Search Bar */}
        <div className="relative w-full max-w-2xl mx-auto mb-16">
          <div className="relative group">
            <input 
              type="text" 
              placeholder="Search trending movies..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearching(true)}
              onBlur={() => setTimeout(() => setIsSearching(false), 200)}
              className="w-full bg-white/10 border border-white/20 rounded-full py-4 px-14 text-lg text-white placeholder-gray-400 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 backdrop-blur-xl shadow-[0_0_30px_rgba(168,85,247,0.2)] transition-all"
            />
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-pink-500 w-6 h-6" />
          </div>

          <AnimatePresence>
            {isSearching && searchQuery.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                className="absolute w-full mt-4 bg-[#0a0a0a]/95 backdrop-blur-3xl border border-white/10 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] z-50 max-h-96 overflow-y-auto"
              >
                {searchResults.length === 0 ? (
                  <div className="p-6 text-center text-gray-400">No movies found.</div>
                ) : (
                  searchResults.map(movie => (
                    <div key={movie._id} className="flex items-center gap-4 p-4 border-b border-white/5 hover:bg-white/10 cursor-pointer transition-colors" onClick={() => window.location.href = `/movie/${movie._id}`}>
                      <img src={movie.poster} alt={movie.title} className="w-12 h-16 rounded object-cover shadow-md" />
                      <div>
                        <h4 className="font-bold text-lg text-white">{movie.title}</h4>
                        <p className="text-sm text-yellow-400 font-bold">⭐ {movie.rating}</p>
                      </div>
                    </div>
                  ))
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Horizontal Scrolling Sections */}
        <MovieRow title="Now Showing 🍿" movies={nowShowing} />
        <MovieRow title="Popular Hits 🔥" movies={popular} />
        <MovieRow title="Upcoming Releases 🚀" movies={upcoming} />

      </div>
    </div>
  );
};

const MovieRow = ({ title, movies }) => {
  if (!movies || movies.length === 0) return null;
  return (
    <div className="mb-12">
      <h2 className="text-2xl md:text-3xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">{title}</h2>
      <div className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide snap-x">
        {movies.map(movie => (
          <div key={movie._id} className="min-w-[200px] md:min-w-[260px] snap-center shrink-0">
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;

import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useNotification } from '../context/NotificationContext';

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();
  const { addNotification } = useNotification();

  const handleBookNow = () => {
    addNotification(`You selected ${movie.title} 🍿`);
    navigate(`/book/mock-${movie._id || movie.id}`, { 
      state: { 
        show: { 
          _id: `mock-${movie._id || movie.id}`, 
          theater: 'PVR Director\'s Cut', 
          time: '07:15 PM', 
          basePrice: 15, 
          movie: movie 
        } 
      } 
    });
  };

  return (
    <motion.div 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="relative group rounded-xl overflow-hidden bg-white/5 border border-white/10 backdrop-blur-md shadow-lg"
    >
      <div className="aspect-[2/3] w-full relative">
        <img 
          src={movie.poster || movie.backdrop || 'https://via.placeholder.com/500x750?text=No+Image'} 
          alt={movie.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent opacity-90"></div>
        <div className="absolute inset-0 bg-purple-900/20 mix-blend-overlay"></div>
      </div>

      <div className="absolute bottom-0 w-full p-4 flex flex-col justify-end h-full">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          className="transform transition-all duration-300 group-hover:-translate-y-2"
        >
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-white drop-shadow-md line-clamp-2">{movie.title}</h3>
          </div>
          
          <div className="flex items-center gap-2 text-xs text-gray-300 mb-3">
            <span className="bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2 py-0.5 rounded shadow-[0_0_8px_rgba(168,85,247,0.4)]">
              {movie.genre}
            </span>
            <span className="flex items-center text-yellow-400 font-bold">
              ⭐ {(movie.rating || 0).toFixed(1)}
            </span>
          </div>

          <button 
            onClick={handleBookNow}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white py-2 rounded-lg font-bold transition-all shadow-[0_0_15px_rgba(219,39,119,0.5)] opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0"
          >
            <Play className="w-4 h-4 fill-current" /> Book Now
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default MovieCard;

import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Star } from 'lucide-react';

const Theaters = () => {
  const navigate = useNavigate();

  // Mocking Theater Data
  const theaters = [
    { _id: 't1', name: "PVR Director's Cut", location: "Vasant Kunj, Delhi", rating: 4.8, type: "Luxury", img: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=800&q=80" },
    { _id: 't2', name: "Cinepolis VIP", location: "Andheri West, Mumbai", rating: 4.6, type: "Premium", img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80" },
    { _id: 't3', name: "INOX Insignia", location: "Koramangala, Bangalore", rating: 4.9, type: "Ultra Luxury", img: "https://images.unsplash.com/photo-1595769816263-9b910be24d5f?auto=format&fit=crop&w=800&q=80" },
    { _id: 't4', name: "SPI Cinemas", location: "Royapettah, Chennai", rating: 4.5, type: "IMAX", img: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=800&q=80" },
  ];

  return (
    <div className="pt-24 px-4 md:px-12 min-h-screen text-white bg-[#050505] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-pink-900/10 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.h1 
          initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          className="text-4xl md:text-5xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 drop-shadow-[0_0_15px_rgba(236,72,153,0.5)]"
        >
          Premium Theaters
        </motion.h1>
        <motion.p 
          initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}
          className="text-gray-400 mb-12 text-lg"
        >
          Experience cinema in ultimate comfort and luxury.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 pb-20">
          {theaters.map((theater, idx) => (
            <motion.div 
              key={theater._id}
              initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 * idx }}
              className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-md shadow-[0_0_30px_rgba(0,0,0,0.5)] group cursor-pointer"
              onClick={() => navigate(`/theater/${theater._id}`)}
              whileHover={{ y: -10 }}
            >
              <div className="h-64 sm:h-80 w-full overflow-hidden relative">
                <img src={theater.img} alt={theater.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent"></div>
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 flex items-center gap-1">
                   <Star className="w-4 h-4 text-yellow-400 fill-current" />
                   <span className="font-bold text-sm">{theater.rating}</span>
                </div>
              </div>

              <div className="p-6 md:p-8 relative">
                <div className="absolute -top-6 right-8 bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 rounded-lg font-black text-sm shadow-[0_0_15px_rgba(219,39,119,0.5)]">
                  {theater.type}
                </div>
                <h3 className="text-3xl font-black mb-2 text-white group-hover:text-pink-400 transition-colors drop-shadow-md">{theater.name}</h3>
                <p className="flex items-center gap-2 text-gray-400 mb-6">
                  <MapPin className="w-4 h-4 text-purple-500" /> {theater.location}
                </p>
                <button className="text-pink-400 font-bold hover:text-pink-300 transition-colors flex items-center gap-2 uppercase tracking-widest text-sm">
                  View Experience & Shows →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Theaters;

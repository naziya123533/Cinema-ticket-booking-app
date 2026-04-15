import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { Play, Loader, Star, Clock, Ticket } from 'lucide-react';
import { motion } from 'framer-motion';

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mocked Cast & Reviews Data for demonstration of the modern cinematic UI
  const mockCast = [
    { name: "Robert Downey Jr.", role: "Lead Hero", img: "https://i.pravatar.cc/150?u=a" },
    { name: "Scarlett Johansson", role: "Sidekick", img: "https://i.pravatar.cc/150?u=b" },
    { name: "Chris Evans", role: "Captain", img: "https://i.pravatar.cc/150?u=c" },
    { name: "Mark Ruffalo", role: "Scientist", img: "https://i.pravatar.cc/150?u=d" },
  ];

  const mockReviews = [
    { author: "CinemaLover99", rating: 5, text: "An absolute visual masterpiece! The action scenes were breathtaking." },
    { author: "MovieCritic", rating: 4, text: "Great story and character development, but the pacing was a bit slow in the middle." },
  ];

  useEffect(() => {
    const fetchMovieData = async () => {
      try {
        const [{ data: movieData }, { data: showsData }] = await Promise.all([
          api.get(`/movies/${id}`),
          api.get(`/shows/movie/${id}`).catch(() => ({ data: [] })) // Fallback if shows endpoint fails or doesn't exist
        ]);
        let validMovieData = movieData;
        
        // Fallback for mock if routing wasn't setup exactly on backend
        if (id.startsWith('mock')) {
             const mockRes = await api.get('/movies');
             const m = mockRes.data.find(x => x._id === id);
             if (m) {
                 setMovie(m);
                 validMovieData = m;
             }
        } else {
             setMovie(movieData);
        }

        let validShows = showsData || [];
        if (validShows.length === 0 && validMovieData) {
            validShows = [
                { _id: 'mock-1', theater: 'PVR Director\'s Cut', time: '10:00 AM', basePrice: 15, movie: validMovieData },
                { _id: 'mock-2', theater: 'PVR Director\'s Cut', time: '01:30 PM', basePrice: 15, movie: validMovieData },
                { _id: 'mock-3', theater: 'Cinepolis VIP', time: '04:00 PM', basePrice: 18, movie: validMovieData },
                { _id: 'mock-4', theater: 'Cinepolis VIP', time: '07:15 PM', basePrice: 18, movie: validMovieData },
            ];
        }
        setShows(validShows);
      } finally {
        setLoading(false);
      }
    };
    fetchMovieData();
  }, [id]);

  if (loading || !movie) {
    return (
      <div className="h-screen w-full flex justify-center items-center bg-[#050505]">
        <div className="w-16 h-16 border-t-4 border-purple-500 border-solid rounded-full animate-spin shadow-[0_0_15px_rgba(168,85,247,0.5)]"></div>
      </div>
    );
  }

  // Group shows by theater
  const showsByTheater = shows.reduce((acc, show) => {
    if (!acc[show.theater]) acc[show.theater] = [];
    acc[show.theater].push(show);
    return acc;
  }, {});

  const trailerMatch = movie.trailerLink?.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
  const embedUrl = trailerMatch ? `https://www.youtube.com/embed/${trailerMatch[1]}` : null;

  return (
    <div className="bg-[#050505] text-white min-h-screen pb-20">
      {/* Large Banner Section */}
      <div className="relative h-[85vh] w-full mt-0">
        <div className="absolute inset-0">
          <img src={movie.backdrop || movie.poster || 'https://via.placeholder.com/1920x1080?text=No+Backdrop'} alt={movie.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0514]/90 via-[#0a0514]/50 to-transparent"></div>
        </div>
        
        <div className="absolute bottom-0 px-4 md:px-16 w-full pb-16 z-10 max-w-7xl mx-auto left-0 right-0">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            className="text-5xl md:text-8xl font-black mb-6 drop-shadow-2xl text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400"
          >
            {movie.title}
          </motion.h1>
          
          <motion.div 
            initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}
            className="flex flex-wrap items-center gap-4 text-sm md:text-base font-bold text-gray-300 mb-8"
          >
            <span className="flex items-center gap-1 text-yellow-400 bg-yellow-400/10 px-3 py-1 rounded-full border border-yellow-400/30">
              <Star className="w-4 h-4 fill-current" /> {(movie.rating || 0).toFixed(1)} / 10
            </span>
            <span className="flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full backdrop-blur-md">
              <Clock className="w-4 h-4" /> {movie.duration || 120} min
            </span>
            <span className="bg-purple-600/20 text-purple-300 border border-purple-500/30 px-3 py-1 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.3)]">
              {movie.genre}
            </span>
          </motion.div>
          
          <motion.p 
            initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
            className="max-w-3xl text-gray-300 md:text-xl mb-10 leading-relaxed font-light"
          >
            {movie.description}
          </motion.p>

          <motion.button 
             initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
             onClick={() => document.getElementById('timings').scrollIntoView({ behavior: 'smooth' })}
             className="flex items-center gap-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-8 py-4 rounded-full font-black text-lg transition-all shadow-[0_0_30px_rgba(219,39,119,0.5)] hover:scale-105"
          >
             <Ticket className="w-6 h-6" /> Book Tickets
          </motion.button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-16 space-y-20 mt-12 relative z-10">
        
        {/* Watch Trailer Section */}
        <section>
          <h2 className="text-3xl font-black mb-8 border-l-4 border-pink-500 pl-4 text-white">Watch Trailer</h2>
          <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(168,85,247,0.2)] bg-black/50 border border-white/10 backdrop-blur-sm">
             {embedUrl ? (
                <iframe src={embedUrl} className="w-full h-full" allowFullScreen title="Movie Trailer" />
             ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-gray-500 relative bg-gradient-to-br from-gray-900 to-black">
                   <Play className="w-20 h-20 mb-4 opacity-20" />
                   <p className="text-lg font-bold">Trailer currently unavailable</p>
                </div>
             )}
          </div>
        </section>

        {/* Cast & Crew (Mocked) */}
        <section>
          <h2 className="text-3xl font-black mb-8 border-l-4 border-purple-500 pl-4 text-white">Top Cast</h2>
          <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide">
            {mockCast.map((actor, idx) => (
              <div key={idx} className="flex flex-col items-center min-w-[120px] group cursor-pointer">
                <div className="w-24 h-24 rounded-full overflow-hidden mb-3 border-2 border-transparent group-hover:border-pink-500 transition-all p-1">
                   <div className="w-full h-full rounded-full overflow-hidden">
                      <img src={actor.img} alt={actor.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                   </div>
                </div>
                <h4 className="font-bold text-center text-sm md:text-base group-hover:text-pink-400 transition-colors">{actor.name}</h4>
                <p className="text-xs text-gray-400 text-center">{actor.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Show Timings Section */}
        <section id="timings">
          <h2 className="text-3xl font-black mb-8 border-l-4 border-pink-500 pl-4 text-white">Select Shows</h2>
          
          {Object.keys(showsByTheater).length === 0 ? (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-10 text-center backdrop-blur-md">
               <Ticket className="w-16 h-16 mx-auto mb-4 text-purple-500/50" />
               <p className="text-2xl font-bold text-gray-300">No shows available for this movie right now.</p>
               <p className="text-gray-500 mt-2">Please check back later or select another movie.</p>
            </div>
          ) : (
            <div className="grid lg:grid-cols-2 gap-8">
              {Object.entries(showsByTheater).map(([theater, theaterShows]) => (
                <motion.div 
                  whileHover={{ y: -5 }}
                  key={theater} 
                  className="bg-white/5 border border-white/10 backdrop-blur-lg rounded-2xl p-6 md:p-8 shadow-xl"
                >
                  <h3 className="text-2xl font-black mb-6 text-purple-300 flex items-center gap-2">
                     {theater}
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    {theaterShows.map(show => (
                      <button 
                        key={show._id} 
                        onClick={() => navigate(`/book/${show._id}`, { state: { show } })}
                        className="relative group overflow-hidden border border-purple-500/50 hover:border-pink-500 transition-all px-8 py-3 rounded-lg text-white font-bold bg-purple-900/20 hover:bg-pink-600 shadow-[0_0_10px_rgba(168,85,247,0.1)] hover:shadow-[0_0_20px_rgba(236,72,153,0.4)]"
                      >
                        <span className="relative z-10 group-hover:text-white transition-colors">{show.time}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* Reviews Section (Mocked) */}
        <section>
          <h2 className="text-3xl font-black mb-8 border-l-4 border-purple-500 pl-4 text-white">Audience Reviews</h2>
          <div className="grid md:grid-cols-2 gap-6">
             {mockReviews.map((review, idx) => (
                <div key={idx} className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-6 shadow-lg">
                   <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                         <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center font-bold text-lg">
                            {review.author.charAt(0)}
                         </div>
                         <span className="font-bold text-gray-200">{review.author}</span>
                      </div>
                      <div className="flex items-center text-yellow-500 gap-1">
                         <Star className="w-4 h-4 fill-current" />
                         <span className="font-bold">{review.rating}.0</span>
                      </div>
                   </div>
                   <p className="text-gray-400 italic">"{review.text}"</p>
                </div>
             ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default MovieDetails;

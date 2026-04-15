import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, PlusCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MovieRow = ({ title, movies }) => {
  const rowRef = useRef(null);
  const [isMoved, setIsMoved] = useState(false);
  const navigate = useNavigate();

  const handleClick = (direction) => {
    setIsMoved(true);
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="h-40 space-y-0.5 md:space-y-2 px-4 md:px-12 relative group mt-8">
      <h2 className="w-56 cursor-pointer text-sm font-semibold text-[#e5e5e5] transition duration-200 hover:text-white md:text-2xl">
        {title}
      </h2>
      <div className="group relative md:-ml-2">
        <ChevronLeft
          className={`absolute top-0 bottom-0 left-2 z-40 m-auto h-9 w-9 cursor-pointer opacity-0 transition hover:scale-125 group-hover:opacity-100 ${
            !isMoved && 'hidden'
          }`}
          onClick={() => handleClick('left')}
        />

        <div
          ref={rowRef}
          className="flex items-center space-x-2.5 overflow-x-scroll scrollbar-hide md:space-x-4 md:p-2 no-scrollbar"
        >
          {movies.map((movie) => (
            <div
              key={movie._id}
              className="relative h-28 min-w-[180px] cursor-pointer transition-all duration-300 ease-out md:h-36 md:min-w-[260px] md:hover:scale-110 group/item z-10 hover:z-20 hover:shadow-2xl hover:shadow-netflix/20 rounded md:rounded overflow-hidden"
              onClick={() => navigate(`/movie/${movie._id}`)}
            >
              <img
                src={movie.backdrop || movie.poster}
                className="object-cover h-full w-full transition-transform duration-500 group-hover/item:scale-105"
                alt={movie.title}
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-0 group-hover/item:opacity-100 transition-all duration-300 flex flex-col justify-end items-center p-4 backdrop-blur-[2px]">
                 <div className="flex gap-4 mb-3 transform translate-y-4 group-hover/item:translate-y-0 transition-transform duration-300 delay-75">
                    <button className="bg-white text-black p-2 rounded-full hover:bg-gray-300 hover:scale-110 transition-transform shadow-[0_0_15px_rgba(255,255,255,0.4)]">
                       <Play className="w-5 h-5 fill-current ml-0.5" />
                    </button>
                    <button className="border-2 border-gray-400/80 text-white p-2 rounded-full hover:border-white hover:bg-white/20 hover:scale-110 transition-all backdrop-blur-md">
                       <PlusCircle className="w-5 h-5" />
                    </button>
                 </div>
                 <h3 className="text-white font-extrabold text-sm md:text-base text-center transform translate-y-4 group-hover/item:translate-y-0 transition-transform duration-300 drop-shadow-md">{movie.title}</h3>
                 <div className="flex items-center gap-2 text-[10px] md:text-xs text-gray-300 mt-1.5 transform translate-y-4 group-hover/item:translate-y-0 transition-transform duration-300 delay-100">
                    <span className="text-green-500 font-bold border border-green-500/30 bg-green-500/10 px-1.5 py-0.5 rounded shadow-[0_0_5px_rgba(34,197,94,0.3)]">{movie.rating*10}% Match</span>
                    <span className="bg-black/50 px-1.5 py-0.5 rounded border border-white/20 backdrop-blur-md">{movie.duration}m</span>
                 </div>
              </div>
            </div>
          ))}
        </div>

        <ChevronRight
          className="absolute top-0 bottom-0 right-2 z-40 m-auto h-9 w-9 cursor-pointer opacity-0 transition hover:scale-125 group-hover:opacity-100"
          onClick={() => handleClick('right')}
        />
      </div>
    </div>
  );
};

export default MovieRow;

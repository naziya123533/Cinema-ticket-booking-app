import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { Loader } from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [poster, setPoster] = useState('');
  const [backdrop, setBackdrop] = useState('');
  const [genre, setGenre] = useState('');
  const [duration, setDuration] = useState('');
  const [rating, setRating] = useState('');

  useEffect(() => {
    if (!user || !user.isAdmin) {
      navigate('/');
      return;
    }

    const fetchMovies = async () => {
      try {
        const { data } = await api.get('/movies');
        setMovies(data);
        setLoading(false);
      } catch (error) {
        console.error(error);
      }
    };
    fetchMovies();
  }, [user, navigate]);

  const handleAddMovie = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/movies', {
        title, description, poster, backdrop, genre, duration: Number(duration), rating: Number(rating)
      });
      setMovies([...movies, data]);
      // Reset form
      setTitle(''); setDescription(''); setPoster(''); setBackdrop(''); setGenre(''); setDuration(''); setRating('');
      alert('Movie added');
    } catch (error) {
      console.error(error);
      alert('Failed to add movie');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this movie?')) {
      try {
        await api.delete(`/movies/${id}`);
        setMovies(movies.filter(m => m._id !== id));
      } catch (error) {
        console.error(error);
        alert('Failed to delete');
      }
    }
  };

  if (loading) return <div className="h-screen flex justify-center items-center"><Loader className="w-10 h-10 animate-spin text-netflix" /></div>;

  return (
    <div className="pt-24 px-4 md:px-12 pb-24 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1 bg-[#181818] p-6 rounded shadow-xl h-fit border border-gray-800">
           <h2 className="text-xl font-bold mb-6">Add New Movie</h2>
           <form onSubmit={handleAddMovie} className="flex flex-col gap-4">
             <input type="text" placeholder="Title" className="bg-[#333] rounded px-4 py-2 text-sm focus:outline-none focus:bg-[#454545]" value={title} onChange={(e) => setTitle(e.target.value)} required />
             <textarea placeholder="Description" className="bg-[#333] rounded px-4 py-2 text-sm h-24 focus:outline-none focus:bg-[#454545]" value={description} onChange={(e) => setDescription(e.target.value)} required></textarea>
             <input type="text" placeholder="Poster URL" className="bg-[#333] rounded px-4 py-2 text-sm focus:outline-none focus:bg-[#454545]" value={poster} onChange={(e) => setPoster(e.target.value)} required />
             <input type="text" placeholder="Backdrop URL" className="bg-[#333] rounded px-4 py-2 text-sm focus:outline-none focus:bg-[#454545]" value={backdrop} onChange={(e) => setBackdrop(e.target.value)} />
             <input type="text" placeholder="Genre" className="bg-[#333] rounded px-4 py-2 text-sm focus:outline-none focus:bg-[#454545]" value={genre} onChange={(e) => setGenre(e.target.value)} required />
             <input type="number" placeholder="Duration (mins)" className="bg-[#333] rounded px-4 py-2 text-sm focus:outline-none focus:bg-[#454545]" value={duration} onChange={(e) => setDuration(e.target.value)} required />
             <input type="number" step="0.1" placeholder="Rating (0-10)" className="bg-[#333] rounded px-4 py-2 text-sm focus:outline-none focus:bg-[#454545]" value={rating} onChange={(e) => setRating(e.target.value)} required />
             <button type="submit" className="bg-netflix text-white font-bold py-2 rounded mt-2 hover:bg-red-700 transition">Add Movie</button>
           </form>
        </div>

        <div className="md:col-span-2">
           <h2 className="text-xl font-bold mb-6">Manage Movies</h2>
           <div className="bg-[#181818] rounded overflow-hidden shadow-xl border border-gray-800">
             <table className="w-full text-left text-sm">
               <thead className="bg-[#252525] text-gray-300">
                 <tr>
                   <th className="p-4">Movie</th>
                   <th className="p-4">Genre</th>
                   <th className="p-4">Rating</th>
                   <th className="p-4 text-right">Actions</th>
                 </tr>
               </thead>
               <tbody>
                 {movies.map(movie => (
                   <tr key={movie._id} className="border-b border-[#252525] hover:bg-[#202020] transition">
                     <td className="p-4 flex items-center gap-3">
                       <img src={movie.poster} alt={movie.title} className="w-10 h-14 object-cover rounded" />
                       <span className="font-semibold text-white">{movie.title}</span>
                     </td>
                     <td className="p-4 text-gray-400">{movie.genre}</td>
                     <td className="p-4 text-gray-400">{movie.rating}</td>
                     <td className="p-4 text-right">
                       <button onClick={() => handleDelete(movie._id)} className="text-red-500 hover:text-red-400 font-semibold px-2 py-1 rounded border border-red-500/20 hover:border-red-500/50 bg-red-500/10">Delete</button>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

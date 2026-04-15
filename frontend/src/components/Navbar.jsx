import { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { Search, Bell, User, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, logout } = useContext(AuthContext);
  const { notifications, unreadCount, markAllAsRead } = useNotification();
  const [showNotifs, setShowNotifs] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className={`fixed w-full z-50 transition-colors duration-300 ${isScrolled ? 'bg-[#050505] shadow-lg shadow-purple-900/10' : 'bg-gradient-to-b from-[#050505]/90 to-transparent'}`}>
      <div className="flex items-center justify-between px-4 md:px-12 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 font-black text-3xl tracking-wider drop-shadow-[0_0_10px_rgba(236,72,153,0.3)]">
            CINEMAPP
          </Link>
          <div className="hidden md:flex gap-6 text-sm font-bold">
            <Link to="/" className="hover:text-pink-400 transition-colors text-gray-300">Home</Link>
            <Link to="/movies" className="hover:text-pink-400 transition-colors text-gray-300">Movies</Link>
            <Link to="/theaters" className="hover:text-pink-400 transition-colors text-gray-300">Theaters</Link>
            {user?.isAdmin && (
              <Link to="/admin" className="hover:text-pink-400 transition-colors text-purple-400">Admin</Link>
            )}
          </div>
        </div>

        <div className="flex items-center gap-6">
          <Link to="/movies" className="text-gray-300 hover:text-pink-400 transition-colors">
            <Search className="w-5 h-5 cursor-pointer" />
          </Link>

          {/* Notifications Toggle */}
          <div className="relative">
            <div 
              className="cursor-pointer relative text-gray-300 hover:text-pink-400 transition-colors"
              onClick={() => { setShowNotifs(!showNotifs); if (!showNotifs) markAllAsRead(); }}
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <motion.span 
                  initial={{ scale: 0 }} animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 bg-pink-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-[0_0_10px_rgba(219,39,119,0.8)]"
                >
                  {unreadCount}
                </motion.span>
              )}
            </div>

            {/* Notifications Dropdown */}
            <AnimatePresence>
              {showNotifs && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-4 w-72 bg-white/10 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.8)] z-50"
                >
                  <div className="p-4 border-b border-white/10 flex justify-between items-center bg-[#0a0a0a]/50">
                    <h3 className="font-bold text-white">Notifications</h3>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-4 text-sm text-gray-400 text-center">No new notifications</div>
                    ) : (
                      notifications.map(n => (
                        <div key={n.id} className="p-4 border-b border-white/5 text-sm hover:bg-white/5 transition-colors">
                          <span className="text-pink-400 font-bold mr-2">🔔</span>
                          <span className="text-gray-200">{n.message}</span>
                        </div>
                      ))
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          {user ? (
            <div className="group relative flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600 to-pink-600 flex items-center justify-center text-sm font-bold shadow-[0_0_15px_rgba(168,85,247,0.4)]">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="absolute right-0 top-10 hidden group-hover:flex flex-col bg-[#0a0a0a] border border-white/10 rounded-xl py-2 w-40 shadow-2xl backdrop-blur-md">
                <div className="px-4 py-2 text-sm font-bold text-gray-300 hover:text-pink-400 transition" onClick={() => navigate('/my-bookings')}>My Bookings</div>
                <div className="px-4 py-2 text-sm font-bold text-gray-300 hover:text-pink-400 transition flex items-center gap-2 border-t border-white/10 mt-1 pt-2" onClick={handleLogout}>
                  <LogOut className="w-4 h-4"/> Sign out
                </div>
              </div>
            </div>
          ) : (
            <Link to="/login" className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-5 py-2 rounded-full transition hover:from-purple-500 hover:to-pink-500 font-bold text-sm shadow-[0_0_15px_rgba(219,39,119,0.4)] hover:scale-105">
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

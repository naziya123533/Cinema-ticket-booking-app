import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { Loader, MoveLeft, CheckCircle2, CreditCard, Smartphone, Wallet } from 'lucide-react';
import { motion } from 'framer-motion';

const SeatSelection = () => {
  const { showId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useContext(AuthContext);

  const [show, setShow] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookedSeats, setBookedSeats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login', { state: { from: { pathname: `/book/${showId}` } } });
      return;
    }

    const fetchShowDetails = async () => {
      try {
        if (showId.startsWith('mock-') && location.state?.show) {
          setShow(location.state.show);
          setLoading(false);
          return;
        }

        const { data } = await api.get(`/shows/${showId}`);
        setShow(data);
        // FIXME: in a real app, we should also fetch all bookings for this show to setBookedSeats
        // For simplicity we will just assume some random booked seats or keep it empty initially
        
        setLoading(false);
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };
    fetchShowDetails();
  }, [showId, user, navigate, location.state]);

  if (loading || !show) {
    return <div className="h-screen flex justify-center items-center"><Loader className="w-10 h-10 animate-spin text-netflix" /></div>;
  }

  // Generate a mock seat layout 10 rows x 10 cols
  const rows = ['A','B','C','D','E','F','G','H','I','J'];
  const cols = [1,2,3,4,5,6,7,8,9,10];

  const handleSeatClick = (seatId) => {
    if (bookedSeats.includes(seatId)) return;
    
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const handleProceedToPayment = () => {
    setShowPayment(true);
  };

  const handleBooking = async () => {
    if (!paymentMethod) {
      alert('Please select a payment method');
      return;
    }
    setIsProcessing(true);
    try {
      if (showId.startsWith('mock-')) {
         setBookingSuccess(true);
         setTimeout(() => {
            navigate('/');
         }, 3000);
         return;
      }

      const totalPrice = selectedSeats.length * show.basePrice;
      const { data } = await api.post('/bookings', {
        show: show._id,
        seats: selectedSeats,
        totalPrice
      });
      // Mock payment step (directly mark as Paid)
      await api.put(`/bookings/${data._id}/pay`);
      
      setBookingSuccess(true);
      setTimeout(() => {
         navigate('/');
      }, 3000);
    } catch (error) {
      console.error('Booking error', error);
      alert('Error processing payment & booking');
      setIsProcessing(false);
    }
  };

  if (bookingSuccess) {
    return (
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} 
        className="h-screen w-full flex flex-col justify-center items-center bg-black"
      >
        <CheckCircle2 className="w-24 h-24 text-green-500 mb-4" />
        <h1 className="text-3xl font-bold mb-2">Booking Confirmed!</h1>
        <p className="text-gray-400">Redirecting to home...</p>
      </motion.div>
    );
  }

  return (
    <div className="pt-24 px-4 md:px-12 pb-24 max-w-6xl mx-auto">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition group">
        <MoveLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" /> Back to Movie
      </button>

      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2">
           <h2 className="text-3xl font-extrabold mb-12 flex items-center gap-4">
             <span className="w-1 h-8 bg-netflix rounded-full shadow-[0_0_10px_#e50914]"></span>
             Select Seats
           </h2>
           
           <div className="relative w-full h-12 bg-gradient-to-t from-gray-500/10 to-transparent border-t-[6px] border-cyan-500/80 rounded-t-[50%] mb-16 shadow-[0_-15px_30px_rgba(6,182,212,0.15)] flex justify-center items-end pb-3">
             <div className="absolute top-0 w-[80%] h-1 bg-cyan-400 blur-sm"></div>
             <span className="text-xs tracking-[1em] text-cyan-500/80 uppercase font-black drop-shadow-md">Screen</span>
           </div>

           <div className="flex flex-col items-center gap-3 overflow-x-auto pb-4">
             {rows.map(row => (
               <div key={row} className="flex items-center gap-3 md:gap-5">
                 <div className="w-6 text-center text-gray-600 font-bold text-sm tracking-widest">{row}</div>
                 <div className="flex gap-2.5">
                   {cols.map(col => {
                     const seatId = `${row}${col}`;
                     const isBooked = bookedSeats.includes(seatId);
                     const isSelected = selectedSeats.includes(seatId);

                     let seatClass = "w-6 h-6 md:w-8 md:h-8 rounded-t-lg rounded-b-sm cursor-pointer transition-all duration-300 flex items-center justify-center text-[10px] md:text-xs font-bold border-b-4 ";
                     if (isBooked) seatClass += "bg-zinc-800 border-black text-transparent cursor-not-allowed opacity-50";
                     else if (isSelected) seatClass += "bg-netflix border-red-900 text-white scale-110 shadow-[0_0_15px_rgba(229,9,20,0.6)] -translate-y-1";
                     else seatClass += "bg-zinc-700/80 border-zinc-900 text-transparent hover:bg-cyan-500/40 hover:border-cyan-700 hover:text-white hover:shadow-[0_0_10px_rgba(6,182,212,0.5)]";

                     return (
                       <div 
                         key={seatId} 
                         className={seatClass}
                         onClick={() => handleSeatClick(seatId)}
                         title={seatId}
                       >
                         {col}
                       </div>
                     );
                   })}
                 </div>
               </div>
             ))}
           </div>
           
           <div className="flex justify-center gap-10 mt-16 text-sm text-gray-400 font-semibold bg-[#111] py-4 rounded-full border border-gray-800 w-fit mx-auto px-8 shadow-inner">
             <div className="flex items-center gap-3"><div className="w-5 h-5 bg-zinc-700 rounded-t-sm border-b-2 border-zinc-900"></div> Available</div>
             <div className="flex items-center gap-3"><div className="w-5 h-5 bg-netflix rounded-t-sm border-b-2 border-red-900 shadow-[0_0_10px_rgba(229,9,20,0.5)]"></div> Selected</div>
             <div className="flex items-center gap-3"><div className="w-5 h-5 bg-zinc-800 rounded-t-sm border-b-2 border-black opacity-50"></div> Booked</div>
           </div>
        </div>

        <div className="bg-gradient-to-b from-[#1a1a1a] to-[#111] p-6 rounded-xl shadow-2xl h-fit border border-gray-800/80 sticky top-24 backdrop-blur-xl">
           <div className="relative group overflow-hidden rounded mb-6 shadow-2xl shadow-black">
             <img src={show.movie.poster} alt="poster" className="w-full h-48 md:h-64 object-cover transform transition-transform duration-700 group-hover:scale-105" />
             <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
             <h3 className="absolute bottom-4 left-4 text-2xl font-black drop-shadow-lg">{show.movie.title}</h3>
           </div>
           <div className="text-gray-300 text-sm space-y-3 mb-8 bg-black/40 p-4 rounded-lg border border-white/5">
             <p className="flex justify-between w-full"><span className="text-gray-500">Theater</span> <span className="font-bold text-white text-right">{show.theater}</span></p>
             <p className="flex justify-between w-full"><span className="text-gray-500">Time</span> <span className="font-bold text-white bg-white/10 px-2 py-0.5 rounded backdrop-blur-sm">{show.time}</span></p>
             <p className="flex justify-between w-full"><span className="text-gray-500">Seat Price</span> <span className="font-bold text-green-400">${show.basePrice}</span></p>
           </div>
           
           <div className="border-t border-gray-700/50 pt-5 mb-8">
             <p className="flex justify-between text-gray-300 mb-3 items-start">
               <span>Selected Seats:</span>
               <span className="font-bold text-white text-right max-w-[50%] leading-relaxed">{selectedSeats.length > 0 ? selectedSeats.join(', ') : '-'}</span>
             </p>
             <p className="flex justify-between text-2xl font-black text-white mt-4 items-center">
               <span>Total Price:</span>
               <span className="text-netflix drop-shadow-[0_0_10px_rgba(229,9,20,0.5)]">${selectedSeats.length * show.basePrice}</span>
             </p>
           </div>
           
           <button 
             className="w-full bg-netflix text-white py-4 rounded font-bold hover:bg-red-700 disabled:opacity-50 disabled:hover:bg-netflix disabled:cursor-not-allowed transition hover:shadow-[0_0_20px_rgba(229,9,20,0.4)] hover:-translate-y-1 active:translate-y-0"
             disabled={selectedSeats.length === 0}
             onClick={handleProceedToPayment}
           >
             Proceed to Payment
           </button>
        </div>
      </div>

      {/* Payment Modal */}
      {showPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#111] border border-gray-800 rounded-2xl max-w-md w-full p-6 shadow-2xl"
          >
            <h3 className="text-2xl font-black mb-6 text-white text-center">Payment Details</h3>
            
            <div className="space-y-4 mb-8">
               <div className="flex justify-between items-center text-gray-400">
                 <span>Amount to Pay</span>
                 <span className="text-2xl font-black text-netflix">${selectedSeats.length * show.basePrice}</span>
               </div>
               
               <div className="space-y-3 pt-4 border-t border-gray-800">
                 <p className="text-sm font-semibold text-gray-500 mb-2">Select Payment Method</p>
                 
                 {[
                   { id: 'card', name: 'Credit / Debit Card', icon: CreditCard },
                   { id: 'upi', name: 'UPI', icon: Smartphone },
                   { id: 'wallet', name: 'Digital Wallet', icon: Wallet },
                 ].map(method => {
                   const Icon = method.icon;
                   return (
                     <div 
                       key={method.id}
                       onClick={() => setPaymentMethod(method.id)}
                       className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer border transition-all ${paymentMethod === method.id ? 'border-netflix bg-netflix/10' : 'border-gray-700 hover:border-gray-500 bg-black/50'}`}
                     >
                       <Icon className={`w-6 h-6 ${paymentMethod === method.id ? 'text-netflix' : 'text-gray-400'}`} />
                       <span className={`font-bold ${paymentMethod === method.id ? 'text-white' : 'text-gray-300'}`}>{method.name}</span>
                       {paymentMethod === method.id && <CheckCircle2 className="w-5 h-5 text-netflix ml-auto" />}
                     </div>
                   )
                 })}
               </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => setShowPayment(false)}
                className="flex-1 py-3 rounded-xl font-bold bg-gray-800 text-white hover:bg-gray-700 transition"
                disabled={isProcessing}
              >
                Cancel
              </button>
              <button 
                onClick={handleBooking}
                disabled={!paymentMethod || isProcessing}
                className="flex-1 py-3 rounded-xl font-bold bg-netflix text-white hover:bg-red-700 transition disabled:opacity-50 flex justify-center items-center gap-2"
              >
                {isProcessing ? <Loader className="w-5 h-5 animate-spin" /> : 'Pay & Book'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default SeatSelection;

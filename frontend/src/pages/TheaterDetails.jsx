import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Coffee, Speaker, CheckCircle2, Ticket } from 'lucide-react';

const TheaterDetails = () => {
  const { id } = useParams();

  // Mock checking
  const theaterName = id === 't1' ? "PVR Director's Cut" : id === 't2' ? "Cinepolis VIP" : "INOX Insignia";

  return (
    <div className="bg-[#050505] text-white min-h-screen pb-20">
      
      {/* Hero Banner */}
      <div className="relative h-[60vh] w-full mt-0">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1920&q=80" alt="Theater" className="w-full h-full object-cover opacity-70" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent"></div>
        </div>
        
        <div className="absolute bottom-0 px-4 md:px-12 w-full pb-12 z-10 max-w-7xl mx-auto left-0 right-0">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} 
            className="text-5xl md:text-7xl font-black mb-4 drop-shadow-2xl text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400"
          >
            {theaterName}
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}
            className="text-xl text-pink-400 font-bold mb-6"
          >
            Ultimate Luxury & Comfort
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-12 mt-12 space-y-24">
        
        {/* Seating Options */}
        <section>
          <h2 className="text-3xl font-black mb-10 text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Premium Seating Options</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <SeatCard 
              title="Regular" 
              price="$15" 
              desc="Comfortable and budget-friendly. Ergonomic design for a great view." 
              features={["Wide Legroom", "Cup Holder", "Perfect Viewing Angle"]}
              border="border-purple-500/30"
            />
            <SeatCard 
              title="Premium" 
              price="$25" 
              desc="Extra legroom, plush cushioning, and central viewing area." 
              features={["Extra Legroom", "Leather Finish", "Prime Placement"]}
              border="border-pink-500/50"
              glow="shadow-[0_0_30px_rgba(236,72,153,0.3)]"
              badge="Most Popular"
            />
            <SeatCard 
              title="Recliner" 
              price="$40" 
              desc="Full luxury seating. Relax entirely with electronic reclining controls." 
              features={["180° Recline", "Blanket Provided", "USB Charging"]}
              border="border-yellow-500/50"
            />
          </div>
        </section>

        {/* Food & Offers */}
        <section className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-pink-600/20 blur-[100px] rounded-full"></div>
          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-black mb-6 flex items-center gap-3"><Coffee className="w-10 h-10 text-pink-500" /> Food & Offers</h2>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">Indulge in delicious cinematic snacks delivered straight to your seat. Enjoy our signature caramel popcorn, loaded nachos, and special combo deals!</p>
              
              <ul className="space-y-4">
                <li className="flex items-center gap-3 bg-[#0a0a0a] p-4 rounded-xl border border-white/5 shadow-lg">
                  <span className="bg-green-500/20 text-green-400 p-2 rounded text-xs font-bold uppercase tracking-widest">Deal</span>
                  <span className="font-bold text-gray-200">Buy 1 Get 1 Free on Large Popcorn Combos!</span>
                </li>
                <li className="flex items-center gap-3 bg-[#0a0a0a] p-4 rounded-xl border border-white/5 shadow-lg">
                  <span className="bg-purple-500/20 text-purple-400 p-2 rounded text-xs font-bold uppercase tracking-widest">Weekend</span>
                  <span className="font-bold text-gray-200">20% off on all Nachos & Drinks during weekends.</span>
                </li>
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
               <img src="https://images.unsplash.com/photo-1585647347384-2593bc35786b?auto=format&fit=crop&w=400&q=80" alt="Popcorn" className="rounded-2xl border border-white/10 shadow-2xl object-cover h-full" />
               <img src="https://images.unsplash.com/photo-1549488344-c146a2a0debd?auto=format&fit=crop&w=400&q=80" alt="Drinks" className="rounded-2xl border border-white/10 shadow-2xl object-cover h-full mt-8" />
            </div>
          </div>
        </section>

        {/* Experience & Amenities */}
        <section className="text-center pb-20">
          <h2 className="text-3xl font-black mb-12 flex justify-center items-center gap-3"><Speaker className="w-8 h-8 text-purple-500" /> World-Class Experience</h2>
          <div className="grid md:grid-cols-3 gap-8">
             <div className="bg-[#0a0a0a] border border-white/5 p-8 rounded-2xl shadow-xl hover:shadow-[0_0_20px_rgba(168,85,247,0.2)] transition-shadow">
                <h4 className="text-xl font-bold mb-3 text-white">Dolby Atmos Sound</h4>
                <p className="text-gray-400">Immerse yourself completely with breathtaking 360-degree spatial audio.</p>
             </div>
             <div className="bg-[#0a0a0a] border border-white/5 p-8 rounded-2xl shadow-xl hover:shadow-[0_0_20px_rgba(236,72,153,0.2)] transition-shadow">
                <h4 className="text-xl font-bold mb-3 text-white">4K Laser Projection</h4>
                <p className="text-gray-400">Crystal clear visual fidelity, deeper blacks, and ultra-vibrant colors.</p>
             </div>
             <div className="bg-[#0a0a0a] border border-white/5 p-8 rounded-2xl shadow-xl hover:shadow-[0_0_20px_rgba(234,179,8,0.2)] transition-shadow">
                <h4 className="text-xl font-bold mb-3 text-white">VIP Service</h4>
                <p className="text-gray-400">Push-button seat service, hygienic sanitization, and warm hospitality.</p>
             </div>
          </div>
          <button className="mt-16 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-12 py-4 rounded-full font-black text-xl hover:scale-105 transition-all shadow-[0_0_30px_rgba(219,39,119,0.5)] flex items-center gap-2 mx-auto">
            <Ticket className="w-6 h-6" /> View Movies Here
          </button>
        </section>

      </div>
    </div>
  );
};

const SeatCard = ({ title, price, desc, features, border, glow, badge }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className={`bg-[#0a0a0a] border ${border} ${glow || ''} rounded-3xl p-8 relative shadow-2xl flex flex-col`}
  >
    {badge && <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-pink-600 px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase shadow-[0_0_10px_rgba(219,39,119,0.8)]">{badge}</div>}
    <h3 className="text-2xl font-black mb-2 text-white">{title}</h3>
    <div className="text-3xl font-black text-purple-400 mb-4">{price} <span className="text-sm text-gray-500 font-normal">/ seat</span></div>
    <p className="text-gray-400 mb-8 border-b border-white/5 pb-6">{desc}</p>
    <ul className="space-y-4 mb-8 flex-1">
      {features.map((f, i) => (
        <li key={i} className="flex items-center gap-3 text-gray-300 font-medium">
          <CheckCircle2 className="w-5 h-5 text-pink-500" /> {f}
        </li>
      ))}
    </ul>
    <button className={`w-full py-3 rounded-xl font-bold text-white bg-white/5 hover:bg-white/10 transition-colors border ${border}`}>
      Select {title}
    </button>
  </motion.div>
);

export default TheaterDetails;

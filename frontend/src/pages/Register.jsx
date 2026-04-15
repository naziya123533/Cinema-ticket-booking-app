import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await register(name, email, password);
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="relative h-screen w-full bg-black/60 flex items-center justify-center">
      <img
        src="https://assets.nflxext.com/ffe/siteui/vlv3/ab180a27-b661-44d7-a6d9-940cb32f2f4a/7fb62e44-31fd-4e1c-bcaa-0bdafac71e77/US-en-20231009-popsignuptwoweeks-perspective_alpha_website_large.jpg"
        alt="background"
        className="absolute inset-0 z-[-1] w-full h-full object-cover opacity-50"
      />
      <div className="bg-black/80 p-12 md:p-16 rounded mb-24 w-full max-w-md">
        <h1 className="text-3xl font-bold mb-8">Sign Up</h1>
        {error && <div className="bg-orange-500 rounded p-3 mb-4 text-sm">{error}</div>}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Full Name"
            className="bg-[#333] rounded px-5 py-3.5 focus:outline-none focus:bg-[#454545] transition"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="off"
            required
          />
          <input
            type="email"
            placeholder="Email Address"
            className="bg-[#333] rounded px-5 py-3.5 focus:outline-none focus:bg-[#454545] transition"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="new-password"
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="bg-[#333] rounded px-5 py-3.5 focus:outline-none focus:bg-[#454545] transition"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            required
          />
          <button type="submit" className="bg-netflix text-white font-bold py-3.5 rounded mt-4 hover:bg-red-700 transition">
            Sign Up
          </button>
        </form>
        <div className="mt-16 text-gray-400">
           Already have an account?{' '}
          <Link to="/login" className="text-white hover:underline">
            Sign in now.
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;

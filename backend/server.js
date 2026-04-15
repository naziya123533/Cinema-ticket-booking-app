import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';

// Routes
import movieRoutes from './routes/movieRoutes.js';
import authRoutes from './routes/authRoutes.js';

// Models (for temp add route)
import Movie from './models/Movie.js';

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
// app.use('/api/movies', movieRoutes);
app.use('/api/auth', authRoutes);

// 🔥 TEMP ROUTE (movie add karne ke liye)
app.get('/add-movie', async (req, res) => {
  try {
    const movie = new Movie({
      title: "Avengers",
      description: "Superhero movie",
      poster: "img.jpg",
      backdrop: "img.jpg",
      trailerLink: "youtube.com",
      genre: "Action",
      duration: 120,
      rating: 8.5
    });

    await movie.save();
    res.send("Movie Added ✅");
  } catch (error) {
    res.status(500).send("Error");
  }
});

// Test route
app.get('/', (req, res) => {
  res.send('API Running...');
});

app.get('/api/movies', (req, res) => {
  res.json([
    {
      _id: "m1", title: "Pathaan", rating: 9.1, duration: 146, genre: "Action, Thriller",
      description: "An Indian spy races against time to stop an enemy from executing a deadly attack.",
      poster: "https://placehold.co/500x750/1a1a2e/e94560?text=Pathaan",
      backdrop: "https://placehold.co/1920x1080/1a1a2e/e94560?text=Pathaan"
    },
    {
      _id: "m2", title: "Jawan", rating: 9.5, duration: 169, genre: "Action",
      description: "A high-octane action thriller which outlines the emotional journey of a man who is set to rectify the wrongs in the society.",
      poster: "https://placehold.co/500x750/1a1a2e/e94560?text=Jawan",
      backdrop: "https://placehold.co/1920x1080/1a1a2e/e94560?text=Jawan"
    },
    {
      _id: "m3", title: "Animal", rating: 8.8, duration: 201, genre: "Crime, Drama",
      description: "A son's obsessive love for his father leads him on a terrifying and brutal path of revenge.",
      poster: "https://placehold.co/500x750/1a1a2e/e94560?text=Animal",
      backdrop: "https://placehold.co/1920x1080/1a1a2e/e94560?text=Animal"
    },
    {
      _id: "m4", title: "Brahmastra", rating: 8.2, duration: 167, genre: "Fantasy, Action",
      description: "A young man discovers he has the power of fire and a connection to a secret society of guardians.",
      poster: "https://placehold.co/500x750/1a1a2e/e94560?text=Brahmastra",
      backdrop: "https://placehold.co/1920x1080/1a1a2e/e94560?text=Brahmastra"
    },
    {
      _id: "m5", title: "Dunki", rating: 7.9, duration: 161, genre: "Comedy, Drama",
      description: "Friends use an illegal backdoor entry technique to move to another country, struggling on their journey.",
      poster: "https://placehold.co/500x750/1a1a2e/e94560?text=Dunki",
      backdrop: "https://placehold.co/1920x1080/1a1a2e/e94560?text=Dunki"
    },
    {
      _id: "m6", title: "Avengers", rating: 8.9, duration: 143, genre: "Action, Sci-Fi",
      description: "Earth's mightiest heroes must come together.",
      poster: "https://placehold.co/500x750/1a1a2e/e94560?text=Avengers",
      backdrop: "https://placehold.co/1920x1080/1a1a2e/e94560?text=Avengers"
    },
    {
      _id: "m7", title: "Inception", rating: 8.8, duration: 148, genre: "Sci-Fi",
      description: "A thief steals corporate secrets through dream-sharing technology.",
      poster: "https://placehold.co/500x750/1a1a2e/e94560?text=Inception",
      backdrop: "https://placehold.co/1920x1080/1a1a2e/e94560?text=Inception"
    },
    {
      _id: "m8", title: "Interstellar", rating: 8.7, duration: 169, genre: "Sci-Fi, Drama",
      description: "A team of explorers travel through a wormhole in space.",
      poster: "https://placehold.co/500x750/1a1a2e/e94560?text=Interstellar",
      backdrop: "https://placehold.co/1920x1080/1a1a2e/e94560?text=Interstellar"
    },
    {
      _id: "m9", title: "Oppenheimer", rating: 8.6, duration: 180, genre: "Biography, Drama",
      description: "The story of J. Robert Oppenheimer's role in the development of the atomic bomb.",
      poster: "https://placehold.co/500x750/1a1a2e/e94560?text=Oppenheimer",
      backdrop: "https://placehold.co/1920x1080/1a1a2e/e94560?text=Oppenheimer"
    },
    {
      _id: "m10", title: "The Dark Knight", rating: 9.0, duration: 152, genre: "Action, Crime",
      description: "Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
      poster: "https://placehold.co/500x750/1a1a2e/e94560?text=The+Dark+Knight",
      backdrop: "https://placehold.co/1920x1080/1a1a2e/e94560?text=The+Dark+Knight"
    },
    {
      _id: "m11", title: "Spider-Man", rating: 8.3, duration: 148, genre: "Action, Sci-Fi",
      description: "With Spider-Man's identity now revealed, Peter asks Doctor Strange for help.",
      poster: "https://placehold.co/500x750/1a1a2e/e94560?text=Spider-Man",
      backdrop: "https://placehold.co/1920x1080/1a1a2e/e94560?text=Spider-Man"
    },
    {
      _id: "m12", title: "Fighter", rating: 7.5, duration: 166, genre: "Action, Thriller",
      description: "Top IAF aviators come together in the face of imminent danger.",
      poster: "https://placehold.co/500x750/1a1a2e/e94560?text=Fighter",
      backdrop: "https://placehold.co/1920x1080/1a1a2e/e94560?text=Fighter"
    }
  ]);
});

const PORT = process.env.PORT || 5000;

// Custom error handling middleware
app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);
  res.json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
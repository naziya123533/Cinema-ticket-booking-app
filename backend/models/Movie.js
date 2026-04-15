import mongoose from 'mongoose';

const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  poster: {
    type: String,
    required: true,
  },
  backdrop: {
    type: String,
    required: false,
  },
  trailerLink: {
    type: String,
    required: false,
  },
  genre: {
    type: String,
    required: true,
  },
  duration: {
    type: Number, // in minutes
    required: true,
  },
  rating: {
    type: Number,
    required: true,
    default: 0,
  },
}, {
  timestamps: true,
});

const Movie = mongoose.model('Movie', movieSchema);
export default Movie;

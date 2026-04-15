import Movie from '../models/Movie.js';

// @desc    Fetch all movies
// @route   GET /api/movies
// @access  Public
export const getMovies = async (req, res, next) => {
  try {
    const movies = await Movie.find({});
    res.json(movies);
  } catch (error) {
    next(error);
  }
};

// @desc    Fetch single movie
// @route   GET /api/movies/:id
// @access  Public
export const getMovieById = async (req, res, next) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (movie) {
      res.json(movie);
    } else {
      res.status(404);
      throw new Error('Movie not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Create a movie
// @route   POST /api/movies
// @access  Private/Admin
export const createMovie = async (req, res, next) => {
  try {
    const { title, description, poster, backdrop, trailerLink, genre, duration, rating } = req.body;

    const movie = new Movie({
      title,
      description,
      poster,
      backdrop,
      trailerLink,
      genre,
      duration,
      rating,
    });

    const createdMovie = await movie.save();
    res.status(201).json(createdMovie);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a movie
// @route   PUT /api/movies/:id
// @access  Private/Admin
export const updateMovie = async (req, res, next) => {
  try {
    const { title, description, poster, backdrop, trailerLink, genre, duration, rating } = req.body;

    const movie = await Movie.findById(req.params.id);

    if (movie) {
      movie.title = title;
      movie.description = description;
      movie.poster = poster;
      movie.backdrop = backdrop;
      movie.trailerLink = trailerLink;
      movie.genre = genre;
      movie.duration = duration;
      movie.rating = rating;

      const updatedMovie = await movie.save();
      res.json(updatedMovie);
    } else {
      res.status(404);
      throw new Error('Movie not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a movie
// @route   DELETE /api/movies/:id
// @access  Private/Admin
export const deleteMovie = async (req, res, next) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (movie) {
      await movie.deleteOne();
      res.json({ message: 'Movie removed' });
    } else {
      res.status(404);
      throw new Error('Movie not found');
    }
  } catch (error) {
    next(error);
  }
};

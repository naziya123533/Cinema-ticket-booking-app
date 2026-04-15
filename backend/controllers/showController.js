import Show from '../models/Show.js';

// @desc    Get all shows for a movie
// @route   GET /api/shows/movie/:movieId
// @access  Public
export const getShowsByMovie = async (req, res, next) => {
  try {
    const shows = await Show.find({ movie: req.params.movieId });
    res.json(shows);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single show
// @route   GET /api/shows/:id
// @access  Public
export const getShowById = async (req, res, next) => {
  try {
    const show = await Show.findById(req.params.id).populate('movie', 'title poster backdrop');

    if (show) {
      res.json(show);
    } else {
      res.status(404);
      throw new Error('Show not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Create a show
// @route   POST /api/shows
// @access  Private/Admin
export const createShow = async (req, res, next) => {
  try {
    const { movie, theater, date, time, basePrice } = req.body;

    const show = new Show({
      movie,
      theater,
      date,
      time,
      basePrice,
    });

    const createdShow = await show.save();
    res.status(201).json(createdShow);
  } catch (error) {
    next(error);
  }
};

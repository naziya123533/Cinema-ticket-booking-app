import Booking from '../models/Booking.js';
import Show from '../models/Show.js';

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
export const addBookingItems = async (req, res, next) => {
  try {
    const { show, seats, totalPrice } = req.body;

    if (seats && seats.length === 0) {
      res.status(400);
      throw new Error('No seats selected');
    } else {
      const booking = new Booking({
        user: req.user._id,
        show,
        seats,
        totalPrice,
      });

      const createdBooking = await booking.save();
      res.status(201).json(createdBooking);
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged in user bookings
// @route   GET /api/bookings/mybookings
// @access  Private
export const getMyBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate({
        path: 'show',
        populate: {
          path: 'movie',
          select: 'title poster',
        },
      });

    res.json(bookings);
  } catch (error) {
    next(error);
  }
};

// @desc    Get booking by ID
// @route   GET /api/bookings/:id
// @access  Private
export const getBookingById = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('user', 'name email')
      .populate({
        path: 'show',
        populate: {
          path: 'movie',
          select: 'title poster backdrop',
        },
      });

    if (booking) {
      res.json(booking);
    } else {
      res.status(404);
      throw new Error('Booking not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Update booking to paid (Mock payment)
// @route   PUT /api/bookings/:id/pay
// @access  Private
export const updateBookingToPaid = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (booking) {
      booking.paymentStatus = 'Completed';
      const updatedBooking = await booking.save();
      res.json(updatedBooking);
    } else {
      res.status(404);
      throw new Error('Booking not found');
    }
  } catch (error) {
    next(error);
  }
};

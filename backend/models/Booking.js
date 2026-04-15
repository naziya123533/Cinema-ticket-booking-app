import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  show: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Show',
  },
  seats: [{
    type: String, // e.g., 'A1', 'B2'
    required: true,
  }],
  totalPrice: {
    type: Number,
    required: true,
  },
  paymentStatus: {
    type: String,
    required: true,
    default: 'Pending',
    enum: ['Pending', 'Completed', 'Failed'],
  },
}, {
  timestamps: true,
});

const Booking = mongoose.model('Booking', bookingSchema);
export default Booking;

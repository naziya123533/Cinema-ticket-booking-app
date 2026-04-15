import mongoose from 'mongoose';

const showSchema = new mongoose.Schema({
  movie: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Movie',
  },
  theater: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  time: {
    type: String,
    required: true,
  },
  basePrice: {
    type: Number,
    required: true,
  },
}, {
  timestamps: true,
});

const Show = mongoose.model('Show', showSchema);
export default Show;

import express from 'express';
import { getShowsByMovie, getShowById, createShow } from '../controllers/showController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').post(protect, admin, createShow);
router.route('/:id').get(getShowById);
router.route('/movie/:movieId').get(getShowsByMovie);

export default router;

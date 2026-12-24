import express from 'express';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/profile', authMiddleware, (req, res) => {
  res.status(200).json({
    message: 'You accessed a protected route.',
    userId: req.user.id
  });
});

export default router;
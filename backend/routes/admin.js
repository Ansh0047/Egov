import express from 'express';
import { authMiddleware, adminMiddleware } from '../middleware/auth.js';
import {
  getAllUsers,
  getAllRequests,
  getUserStats,
  deleteUser,
  updateUserRole
} from '../controllers/adminController.js';
import { updateRequestStatus } from '../controllers/requestController.js';

const router = express.Router();

router.use(authMiddleware, adminMiddleware);

router.get('/users', getAllUsers);
router.get('/requests', getAllRequests);
router.get('/stats', getUserStats);
router.delete('/users/:id', deleteUser);
router.put('/users/:id/role', updateUserRole);
router.put('/requests/:id/status', updateRequestStatus);

export default router;

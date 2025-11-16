import express from 'express';
import { authMiddleware } from '../middleware/auth.js';
import {
  createRequest,
  getMyRequests,
  getRequestById,
  updateRequestStatus,
  addComment,
  deleteRequest
} from '../controllers/requestController.js';

const router = express.Router();

router.use(authMiddleware);

router.post('/', createRequest);
router.get('/my-requests', getMyRequests);
router.get('/:id', getRequestById);
router.put('/:id/status', updateRequestStatus);
router.post('/:id/comments', addComment);
router.delete('/:id', deleteRequest);

export default router;

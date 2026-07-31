import express from 'express';
import { upload } from '../middleware/uploadMiddleware.js';
import { 
  createEvent, 
  getEvents, 
  registerEvent, 
  getMyRegisteredEvents,
  deleteEvent,
  getEventBoothConfigurations, 
  saveEnterpriseBooths          
} from '../controllers/eventController.js';

const router = express.Router();

// Admin Routes
router.post('/create', upload.single('image'), createEvent);
router.delete('/:id', deleteEvent);

// --- ENTERPRISE BOOTH & 3D MODEL ROUTES ---
router.get('/:eventId/booth-configurations', getEventBoothConfigurations);
router.post('/:eventId/enterprise-booths', upload.any(), saveEnterpriseBooths); // <-- upload.any() multiple 3D models ke liye

// Attendee Routes
router.get('/', getEvents);
router.post('/attendee/register-event', registerEvent);
router.get('/attendee/my-events', getMyRegisteredEvents);

export default router;
import express from 'express';
import {
  registerStudent,
  getStudentProfile,
  getStudentCourses,
  updateStudentProfile,
  deleteStudent
} from '../controllers/studentController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

router.post('/register', registerStudent);
router.route('/:id')
  .get(protect, getStudentProfile)
  .put(protect, updateStudentProfile)
  .delete(protect, admin, deleteStudent);
router.get('/:id/courses', protect, getStudentCourses);

export default router;

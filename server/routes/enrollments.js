import express from 'express';
import {
  enrollInCourse,
  getStudentEnrollments,
  getCourseEnrollments,
  updateProgress,
  unenrollCourse
} from '../controllers/enrollmentController.js';
import { protect, instructor } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, enrollInCourse);
router.get('/student/:studentId', protect, getStudentEnrollments);
router.get('/course/:courseId', protect, instructor, getCourseEnrollments);
router.route('/:enrollmentId')
  .put(protect, updateProgress)
  .delete(protect, unenrollCourse);

export default router;

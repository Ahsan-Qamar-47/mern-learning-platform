import Enrollment from '../models/Enrollment.js';
import Course from '../models/Course.js';

// @desc    Enroll student in course
// @route   POST /api/enrollments
// @access  Private
export const enrollInCourse = async (req, res) => {
  try {
    const { courseId } = req.body;
    
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    const enrollmentExists = await Enrollment.findOne({
      studentId: req.user._id,
      courseId
    });

    if (enrollmentExists) {
      return res.status(400).json({ message: 'Already enrolled in this course' });
    }

    const enrollment = await Enrollment.create({
      studentId: req.user._id,
      courseId
    });

    // Add student to course's students array
    course.students.push(req.user._id);
    await course.save();

    res.status(201).json(enrollment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all enrollments for a student
// @route   GET /api/enrollments/student/:studentId
// @access  Private
export const getStudentEnrollments = async (req, res) => {
  try {
    if (req.user._id.toString() !== req.params.studentId && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized' });
    }

    const enrollments = await Enrollment.find({ studentId: req.params.studentId })
      .populate('courseId');
      
    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all students enrolled in a course
// @route   GET /api/enrollments/course/:courseId
// @access  Private/Instructor
export const getCourseEnrollments = async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    if (course.instructor.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized' });
    }

    const enrollments = await Enrollment.find({ courseId: req.params.courseId })
      .populate('studentId', 'name email');
      
    res.json(enrollments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update enrollment progress
// @route   PUT /api/enrollments/:enrollmentId
// @access  Private
export const updateProgress = async (req, res) => {
  try {
    const { progress } = req.body;
    const enrollment = await Enrollment.findById(req.params.enrollmentId);

    if (!enrollment) {
      return res.status(404).json({ message: 'Enrollment not found' });
    }

    if (enrollment.studentId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    enrollment.progress = progress;
    if (progress === 100) {
      enrollment.status = 'completed';
    }

    const updatedEnrollment = await enrollment.save();
    res.json(updatedEnrollment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Unenroll from course
// @route   DELETE /api/enrollments/:enrollmentId
// @access  Private
export const unenrollCourse = async (req, res) => {
  try {
    const enrollment = await Enrollment.findById(req.params.enrollmentId);

    if (!enrollment) {
      return res.status(404).json({ message: 'Enrollment not found' });
    }

    if (enrollment.studentId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized' });
    }

    // Remove student from course
    const course = await Course.findById(enrollment.courseId);
    if (course) {
      course.students = course.students.filter(
        student => student.toString() !== enrollment.studentId.toString()
      );
      await course.save();
    }

    await Enrollment.deleteOne({ _id: enrollment._id });
    res.json({ message: 'Unenrolled successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

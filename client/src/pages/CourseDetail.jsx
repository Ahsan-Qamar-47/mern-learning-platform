import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Clock, Users, BookOpen, CheckCircle } from 'lucide-react';
import api from '../api/axios';

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [enrolling, setEnrolling] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);

  useEffect(() => {
    const fetchCourseAndStatus = async () => {
      try {
        const { data } = await api.get(`/courses/${id}`);
        setCourse(data);

        // Check if user is enrolled
        const userInfo = localStorage.getItem('userInfo');
        if (userInfo) {
          const { _id } = JSON.parse(userInfo);
          const enrolled = data.students.some(s => s._id === _id);
          setIsEnrolled(enrolled);
        }
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch course');
        setLoading(false);
      }
    };
    fetchCourseAndStatus();
  }, [id]);

  const handleEnroll = async () => {
    const userInfo = localStorage.getItem('userInfo');
    if (!userInfo) {
      navigate('/login?redirect=/courses/' + id);
      return;
    }

    try {
      setEnrolling(true);
      await api.post('/enrollments', { courseId: id });
      setIsEnrolled(true);
      setEnrolling(false);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to enroll');
      setEnrolling(false);
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
    </div>
  );

  if (error) return <div className="text-red-500 text-center mt-20">{error}</div>;
  if (!course) return null;

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="h-64 bg-gradient-to-r from-primary-600 to-primary-800 flex items-center justify-center p-8">
            <h1 className="text-3xl md:text-4xl font-bold text-white text-center">{course.title}</h1>
          </div>
          
          <div className="p-8">
            <div className="flex flex-wrap gap-4 text-slate-600 mb-8 pb-8 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold">
                  {course.instructor?.name?.charAt(0) || 'I'}
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-semibold tracking-wider">Instructor</p>
                  <p className="font-medium text-slate-900">{course.instructor?.name || 'Unknown'}</p>
                </div>
              </div>
              <div className="ml-auto flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Clock className="text-primary-500" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="text-primary-500" />
                  <span>{course.students.length} Enrolled</span>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">About this course</h2>
                <div className="prose text-slate-600">
                  <p className="whitespace-pre-line leading-relaxed">{course.description}</p>
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">What you'll learn</h3>
                <ul className="space-y-3">
                  {['Master the core concepts', 'Build real-world applications', 'Best practices and patterns', 'Deploy to production'].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 h-fit">
                <div className="text-3xl font-bold text-slate-900 mb-6">
                  ${course.price === 0 ? 'Free' : course.price.toFixed(2)}
                </div>
                
                {isEnrolled ? (
                  <button 
                    className="w-full bg-green-500 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 cursor-default"
                  >
                    <CheckCircle className="h-5 w-5" /> Enrolled
                  </button>
                ) : (
                  <button 
                    onClick={handleEnroll}
                    disabled={enrolling}
                    className="w-full btn-primary py-3 flex justify-center items-center"
                  >
                    {enrolling ? (
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    ) : (
                      'Enroll Now'
                    )}
                  </button>
                )}
                
                <p className="text-xs text-center text-slate-500 mt-4">
                  30-Day Money-Back Guarantee
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;

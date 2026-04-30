import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { BookOpen, PlayCircle } from 'lucide-react';
import api from '../api/axios';

const Dashboard = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  useEffect(() => {
    if (!userInfo) {
      navigate('/login');
      return;
    }

    const fetchEnrollments = async () => {
      try {
        const { data } = await api.get(`/enrollments/student/${userInfo._id}`);
        setEnrollments(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load dashboard data');
        setLoading(false);
      }
    };

    fetchEnrollments();
  }, [navigate]);

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Welcome back, {userInfo?.name}!</h1>
            <p className="text-slate-500 mt-1">Here is your learning progress</p>
          </div>
        </div>

        {error && <div className="text-red-500 mb-6 bg-red-50 p-4 rounded-lg">{error}</div>}

        <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-primary-600" />
          My Enrolled Courses
        </h2>

        {enrollments.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-12 text-center">
            <h3 className="text-lg font-medium text-slate-900 mb-2">You aren't enrolled in any courses yet.</h3>
            <p className="text-slate-500 mb-6">Explore our catalog and start learning today!</p>
            <Link to="/courses" className="btn-primary">Browse Courses</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrollments.map((enrollment) => (
              <div key={enrollment._id} className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex flex-col">
                <h3 className="font-bold text-lg text-slate-900 mb-2 line-clamp-2">
                  {enrollment.courseId?.title || 'Unknown Course'}
                </h3>
                
                <div className="mt-auto pt-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-slate-700">Progress</span>
                    <span className="text-primary-600 font-bold">{enrollment.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2.5 mb-6">
                    <div className="bg-primary-600 h-2.5 rounded-full transition-all duration-500" style={{ width: `${enrollment.progress}%` }}></div>
                  </div>
                  
                  <Link 
                    to={`/courses/${enrollment.courseId?._id}`}
                    className="w-full btn-secondary flex justify-center items-center gap-2"
                  >
                    <PlayCircle className="h-4 w-4" /> Continue Learning
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

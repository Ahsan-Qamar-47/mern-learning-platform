import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Users, Tag } from 'lucide-react';
import { motion } from 'framer-motion';

const CourseCard = ({ course }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl shadow-sm hover:shadow-md border border-slate-100 overflow-hidden transition-all duration-300 flex flex-col"
    >
      <div className="h-48 bg-gradient-to-br from-primary-100 to-primary-50 relative">
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-primary-700 shadow-sm">
          {course.category}
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-3">
          <Tag className="h-4 w-4" />
          <span>${course.price.toFixed(2)}</span>
          <span className="mx-2">•</span>
          <Clock className="h-4 w-4" />
          <span>{course.duration}</span>
        </div>
        <Link to={`/courses/${course._id}`}>
          <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2 hover:text-primary-600 transition-colors">
            {course.title}
          </h3>
        </Link>
        <p className="text-slate-500 text-sm mb-4 line-clamp-2 flex-grow">
          {course.description}
        </p>
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold text-xs">
              {course.instructor?.name?.charAt(0) || 'I'}
            </div>
            <span className="text-sm font-medium text-slate-700">
              {course.instructor?.name || 'Instructor'}
            </span>
          </div>
          <Link to={`/courses/${course._id}`} className="text-primary-600 hover:text-primary-700 text-sm font-semibold flex items-center gap-1">
            View Details &rarr;
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default CourseCard;

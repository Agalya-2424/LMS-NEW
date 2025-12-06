import React, { useEffect, useState } from 'react';
import API from '../api';

const Courses2 = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    API.get('courses/')
      .then(res => setCourses(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h2>All Courses</h2>
      <div className="grid grid-cols-3 gap-4">
        {courses.map(course => (
          <div key={course.id} className="border p-4 rounded">
            <img src={`http://127.0.0.1:8000${course.image}`} alt={course.title} className="h-40 w-full object-cover"/>
            <h3 className="font-bold mt-2">{course.title}</h3>
            <p>{course.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses2;

import React from 'react';
import API from '../api';

const CoursePage2 = ({ courseId }) => {

  const handleEnroll = () => {
    API.post('enrollments/', { course: courseId })
      .then(res => alert("Enrolled successfully!"))
      .catch(err => alert("Error enrolling!"));
  }

  return (
    <div>
      <button onClick={handleEnroll} className="bg-blue-500 text-white px-4 py-2 rounded">
        Enroll Now
      </button>
    </div>
  )
}

export default CoursePage2;

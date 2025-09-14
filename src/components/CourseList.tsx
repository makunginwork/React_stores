import React from 'react'
import useCourseStore from '../stores/courseStore'

const CourseList: React.FC = () => {
  const { availableCourses, selectedCourses, addCourse } = useCourseStore()

  return (
    <div className="course-list">
      <h3>รายวิชาที่เปิดสอน</h3>
      <div className="available-courses">
        {availableCourses.map(course => (
          <div key={course.id} className="course-item">
            <span>{course.id} - {course.name}</span>
            <span>{course.credits} หน่วยกิต</span>
            <button 
              onClick={() => addCourse(course)}
              disabled={selectedCourses.some(c => c.id === course.id)}
            >
              {selectedCourses.some(c => c.id === course.id) ? 'ลงทะเบียนแล้ว' : 'ลงทะเบียน'}
            </button>
          </div>
        ))}
      </div>

      <h3>รายวิชาที่ลงทะเบียน</h3>
      <div className="selected-courses">
        {selectedCourses.length === 0 ? (
          <p>ยังไม่มีรายวิชาที่ลงทะเบียน</p>
        ) : (
          selectedCourses.map(course => (
            <div key={course.id} className="course-item">
              <span>{course.id} - {course.name}</span>
              <span>{course.credits} หน่วยกิต</span>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default CourseList
import React from 'react'
import useCourseStore from '../stores/courseStore'
import DropButton from './DropButton'

const CourseDrop: React.FC = () => {
  const { selectedCourses, dropCourse, totalCredits, gpa, calculateGPA } = useCourseStore()

  const handleDrop = (courseId: string) => {
    dropCourse(courseId)
  }

  return (
    <div className="course-drop">
      <h3>รายวิชาที่ลงทะเบียน (ถอน/แยกโปรแสดงผลอีกส่วนหนึ่งของหน้าจอ)</h3>
      
      <div className="course-summary">
        <div className="summary-item">
          <strong>หน่วยกิตรวม:</strong> {totalCredits} หน่วยกิต
        </div>
        <div className="summary-item">
          <strong>GPA:</strong> {gpa.toFixed(2)}
          <button onClick={calculateGPA} style={{ marginLeft: '10px' }}>
            คำนวณ GPA
          </button>
        </div>
      </div>

      <div className="registered-courses">
        {selectedCourses.length === 0 ? (
          <p>ไม่มีรายวิชาที่ลงทะเบียน</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>รหัสวิชา</th>
                <th>ชื่อวิชา</th>
                <th>หน่วยกิต</th>
                <th>การดำเนินการ</th>
              </tr>
            </thead>
            <tbody>
              {selectedCourses.map(course => (
                <tr key={course.id}>
                  <td>{course.id}</td>
                  <td>{course.name}</td>
                  <td>{course.credits}</td>
                  <td>
                    <DropButton 
                      courseId={course.id} 
                      onDrop={handleDrop}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default CourseDrop
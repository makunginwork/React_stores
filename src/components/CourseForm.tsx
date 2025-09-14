import React, { useState } from 'react'
import useCourseStore from '../stores/courseStore'

const CourseForm: React.FC = () => {
  const { addCourse } = useCourseStore()
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    credits: 0
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.id && formData.name && formData.credits > 0) {
      addCourse({
        id: formData.id,
        name: formData.name,
        credits: formData.credits
      })
      // Reset form
      setFormData({ id: '', name: '', credits: 0 })
    }
  }

  return (
    <div className="course-form">
      <h3>เพิ่มรายวิชา</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            placeholder="รหัสวิชา"
            value={formData.id}
            onChange={(e) => setFormData({ ...formData, id: e.target.value })}
          />
        </div>
        <div className="form-group">
          <input
            type="text"
            placeholder="ชื่อวิชา"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>
        <div className="form-group">
          <input
            type="number"
            placeholder="หน่วยกิต"
            value={formData.credits || ''}
            onChange={(e) => setFormData({ ...formData, credits: parseInt(e.target.value) || 0 })}
          />
        </div>
        <button type="submit">เพิ่มรายวิชา</button>
      </form>
    </div>
  )
}

export default CourseForm
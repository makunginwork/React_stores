import React from 'react'

interface DropButtonProps {
  courseId: string
  onDrop: (courseId: string) => void
}

const DropButton: React.FC<DropButtonProps> = ({ courseId, onDrop }) => {
  const handleDrop = () => {
    if (window.confirm('คุณแน่ใจหรือไม่ที่จะถอนรายวิชานี้?')) {
      onDrop(courseId)
    }
  }

  return (
    <button 
      className="drop-button"
      onClick={handleDrop}
      style={{
        backgroundColor: '#dc3545',
        color: 'white',
        border: 'none',
        padding: '5px 10px',
        borderRadius: '4px',
        cursor: 'pointer'
      }}
    >
      ถอนรายวิชา
    </button>
  )
}

export default DropButton
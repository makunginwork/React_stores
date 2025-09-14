import { create } from 'zustand'

interface Course {
  id: string
  name: string
  credits: number
}

interface CourseStore {
  availableCourses: Course[]
  selectedCourses: Course[]
  totalCredits: number
  gpa: number
  
  addCourse: (course: Course) => void
  removeCourse: (courseId: string) => void
  calculateGPA: () => void
  dropCourse: (courseId: string) => void
}

const useCourseStore = create<CourseStore>((set, get) => ({
  availableCourses: [
    { id: '10301211', name: 'คณิตศาสตร์สำหรับวิทยาการคอมพิวเตอร์', credits: 3 },
    { id: '10301222', name: 'โครงสร้างข้อมูลและอัลกอริทึม', credits: 3 },
    { id: '10301223', name: 'ฐานข้อมูลโครงสร้างเชิงสัมพันธ์', credits: 3 },
    { id: '10301225', name: 'วิศวกรรมซอฟต์แวร์', credits: 3 },
    { id: '10301231', name: 'เว็บเทคโนโลยี', credits: 3 },
  ],
  
  selectedCourses: [],
  totalCredits: 0,
  gpa: 0,
  
  addCourse: (course) =>
    set((state) => {
      const exists = state.selectedCourses.find(c => c.id === course.id)
      if (exists) return state
      
      const newSelectedCourses = [...state.selectedCourses, course]
      const newTotalCredits = newSelectedCourses.reduce((sum, c) => sum + c.credits, 0)
      
      return {
        selectedCourses: newSelectedCourses,
        totalCredits: newTotalCredits
      }
    }),
  
  removeCourse: (courseId) =>
    set((state) => {
      const newSelectedCourses = state.selectedCourses.filter(c => c.id !== courseId)
      const newTotalCredits = newSelectedCourses.reduce((sum, c) => sum + c.credits, 0)
      
      return {
        selectedCourses: newSelectedCourses,
        totalCredits: newTotalCredits
      }
    }),
  
  dropCourse: (courseId) =>
    set((state) => {
      const newSelectedCourses = state.selectedCourses.filter(c => c.id !== courseId)
      const newTotalCredits = newSelectedCourses.reduce((sum, c) => sum + c.credits, 0)
      
      return {
        selectedCourses: newSelectedCourses,
        totalCredits: newTotalCredits
      }
    }),
  
  calculateGPA: () => {
    // คำนวณ GPA (ตัวอย่าง)
    const courses = get().selectedCourses
    if (courses.length === 0) {
      set({ gpa: 0 })
      return
    }
    
    // สมมติว่ามีเกรดแบบสุ่ม (ในจริงควรมีข้อมูลเกรดจริง)
    const randomGPA = Math.random() * 2 + 2 // GPA 2.0 - 4.0
    set({ gpa: Number(randomGPA.toFixed(2)) })
  }
}))

export default useCourseStore
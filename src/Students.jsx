import { useEffect, useState } from 'react'

function Students() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    async function fetchStudents() {
      try {
        const response = await fetch('/api/students')
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }
        const data = await response.json()
        if (!ignore) setStudents(data)
      } catch (err) {
        if (!ignore) setError(err.message || 'Something went wrong')
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    fetchStudents()
    return () => { ignore = true }
  }, [])

  if (loading) return <p>Loading students...</p>
  if (error) return <p>Error: {error}</p>

  return (
    <div>
      <h1>Students (from Spring Boot backend)</h1>
      <table border="1" cellPadding="8" style={{ borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.course}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Students

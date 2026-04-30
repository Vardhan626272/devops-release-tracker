import { useState, useEffect } from 'react'

function App() {
  const [releases, setReleases] = useState([])
  const [formData, setFormData] = useState({ versionNumber: '', featureName: '', status: '' })

  // 1. Fetch data from Java Backend when the page loads
  useEffect(() => {
    fetchReleases()
  }, [])

  const fetchReleases = async () => {
    try {
      const response = await fetch('https://opulent-guide-7q66x6p9gwwhx6qj-8080.app.github.dev/api/releases')
      const data = await response.json()
      setReleases(data)
    } catch (error) {
      console.error('Error fetching data:', error)
    }
  }

  // 2. Handle form submission to send data to Java Backend
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch('https://opulent-guide-7q66x6p9gwwhx6qj-8080.app.github.dev/api/releases', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      if (response.ok) {
        fetchReleases() // Refresh the table
        setFormData({ versionNumber: '', featureName: '', status: '' }) // Clear the form
      }
    } catch (error) {
      console.error('Error saving data:', error)
    }
  }

  // 3. The User Interface (HTML/JSX)
  return (
    <div style={{ padding: '40px', fontFamily: 'system-ui, sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ borderBottom: '2px solid #333', paddingBottom: '10px' }}>DevOps Release Tracker</h1>

      {/* Input Form */}
      <div style={{ backgroundColor: '#f4f4f5', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
        <h3>Log a New Release</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            placeholder="Version (e.g., v1.2)"
            value={formData.versionNumber}
            onChange={(e) => setFormData({...formData, versionNumber: e.target.value})}
            required
            style={{ padding: '8px', flex: '1' }}
          />
          <input
            type="text"
            placeholder="Feature Name"
            value={formData.featureName}
            onChange={(e) => setFormData({...formData, featureName: e.target.value})}
            required
            style={{ padding: '8px', flex: '2' }}
          />
          <select
            value={formData.status}
            onChange={(e) => setFormData({...formData, status: e.target.value})}
            required
            style={{ padding: '8px', flex: '1' }}
          >
            <option value="" disabled>Select Status</option>
            <option value="Development">Development</option>
            <option value="Testing">Testing</option>
            <option value="Deployed">Deployed</option>
          </select>
          <button type="submit" style={{ padding: '8px 16px', backgroundColor: '#0066cc', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Save
          </button>
        </form>
      </div>

      {/* Data Table */}
      <h3>Release History</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ backgroundColor: '#e4e4e7' }}>
            <th style={{ padding: '12px', borderBottom: '2px solid #d4d4d8' }}>ID</th>
            <th style={{ padding: '12px', borderBottom: '2px solid #d4d4d8' }}>Version</th>
            <th style={{ padding: '12px', borderBottom: '2px solid #d4d4d8' }}>Feature</th>
            <th style={{ padding: '12px', borderBottom: '2px solid #d4d4d8' }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {releases.map((release) => (
            <tr key={release.id} style={{ borderBottom: '1px solid #e4e4e7' }}>
              <td style={{ padding: '12px' }}>{release.id}</td>
              <td style={{ padding: '12px' }}><strong>{release.versionNumber}</strong></td>
              <td style={{ padding: '12px' }}>{release.featureName}</td>
              <td style={{ padding: '12px' }}>
                <span style={{ 
                  padding: '4px 8px', 
                  borderRadius: '12px', 
                  fontSize: '0.85em',
                  backgroundColor: release.status === 'Deployed' ? '#dcfce7' : release.status === 'Testing' ? '#fef08a' : '#e0f2fe',
                  color: '#333'
                }}>
                  {release.status}
                </span>
              </td>
            </tr>
          ))}
          {releases.length === 0 && (
            <tr>
              <td colSpan="4" style={{ textAlign: 'center', padding: '20px', color: '#666' }}>No releases found. Add one above!</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default App
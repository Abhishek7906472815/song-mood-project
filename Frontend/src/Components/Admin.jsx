import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const API_BASE = 'http://localhost:8000'

export default function Admin() {
  const navigate = useNavigate()
  const fileRef = useRef(null)
  const [title, setTitle] = useState('')
  const [artist, setArtist] = useState('')
  const [mood, setMood] = useState('')
  const [file, setFile] = useState(null)
  const [result, setResult] = useState(null)

  const reset = () => {
    setTitle('')
    setArtist('')
    setMood('')
    setFile(null)
    if (fileRef.current) fileRef.current.value = ''
  }

  const handleSubmit = async () => {
    setResult(null)

    if (!title.trim() || !artist.trim() || !mood || !file) {
      setResult({ ok: false, msg: 'Sab fields bharo aur ek song file choose karo.' })
      return
    }

    try {
      const formData = new FormData()
      formData.append('title', title)
      formData.append('artist', artist)
      formData.append('mood', mood)
      formData.append('file', file)

      const token = localStorage.getItem('token')
      const res = await fetch(`${API_BASE}/song`, {
        method: 'POST',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData,
      })
      const data = await res.json()

      if (!res.ok) {
        setResult({ ok: false, msg: data.message || 'Upload failed' })
      } else {
        setResult({ ok: true, msg: 'Song Created' })
        reset()
      }
    } catch (err) {
      setResult({ ok: false, msg: 'Could not reach the server.' })
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div>
      <div className="app-header">
        <strong>Admin — Add Song</strong>
        <button onClick={logout}>Log out</button>
      </div>
      <div className="page-body">
        <div className="field">
          <label>Title</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Song title" />
        </div>
        <div className="field">
          <label>Artist</label>
          <input value={artist} onChange={(e) => setArtist(e.target.value)} placeholder="Artist name" />
        </div>
        <div className="field">
          <label>Mood</label>
          <select value={mood} onChange={(e) => setMood(e.target.value)}>
            <option value="">Select mood</option>
            <option value="happy">Happy</option>
            <option value="sad">Sad</option>
            <option value="angry">Angry</option>
            <option value="neutral">Neutral</option>
            <option value="surprised">Surprised</option>
          </select>
        </div>
        <div className="field">
          <label>Song file</label>
          <input ref={fileRef} type="file" accept="audio/*" onChange={(e) => setFile(e.target.files[0])} />
        </div>
        <button className="btn-primary" onClick={handleSubmit}>
          Add Song
        </button>
        {result && (
          <p className={result.ok ? 'ok-msg' : 'error-msg'}>{result.msg}</p>
        )}
      </div>
    </div>
  )
}

import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const url = 'http://localhost:8000/song'

export default function FacialExpression() {
  const navigate = useNavigate()
  const [songs, setSongs] = useState([])
  const [expression, setExpression] = useState('happy')

  async function fetchSongs() {
    const data = await fetch(url)
    const data1 = await data.json()
    console.log(data1)
    setSongs(data1.all)
  }

  useEffect(() => {
    fetchSongs()
  }, [])

  console.log(songs)

  const filterSongs = songs.filter((el) => el.mood == expression)

  const logout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div>
      <div className="app-header">
        <strong>Song Mood</strong>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <span>Hi, {localStorage.getItem('userName') || 'there'}</span>
          <button onClick={logout}>Log out</button>
        </div>
      </div>
      <div className="page-body">
        <div className="field" style={{ maxWidth: 260 }}>
          <label>Detected / selected mood</label>
          <select value={expression} onChange={(e) => setExpression(e.target.value)}>
            <option value="happy">Happy</option>
            <option value="sad">Sad</option>
            <option value="angry">Angry</option>
            <option value="neutral">Neutral</option>
            <option value="surprised">Surprised</option>
          </select>
        </div>

        <h3>Songs matching "{expression}"</h3>
        {filterSongs.length === 0 && <p>No songs found for this mood yet.</p>}
        <ul>
          {filterSongs.map((song) => (
            <li key={song._id} style={{ marginBottom: 12 }}>
              <strong>{song.title}</strong> — {song.artist}
              <br />
              <audio controls src={song.url}></audio>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

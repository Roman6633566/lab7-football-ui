import { useState, useCallback } from 'react'
import './App.css'

function App() {
  const [serverUrl, setServerUrl] = useState(localStorage.getItem('serverUrl') || '')
  const [matches, setMatches] = useState([])
  const [form, setForm] = useState({ home_team: '', away_team: '', home_score: 0, away_score: 0 })
  const [error, setError] = useState('')

  const fetchMatches = useCallback(async () => {
    try {
      const res = await fetch(`${serverUrl}/matches/`)
      if (!res.ok) throw new Error('Ошибка загрузки')
      const data = await res.json()
      setMatches(data)
      setError('')
    } catch {
      setError('Не удалось подключиться к серверу. Проверьте адрес.')
    }
  }, [serverUrl])

  function saveServer() {
    localStorage.setItem('serverUrl', serverUrl)
    fetchMatches()
  }

  async function addMatch(e) {
    e.preventDefault()
    try {
      const res = await fetch(`${serverUrl}/matches/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, id: Date.now() }),
      })
      if (!res.ok) throw new Error('Ошибка добавления')
      setForm({ home_team: '', away_team: '', home_score: 0, away_score: 0 })
      fetchMatches()
    } catch {
      setError('Не удалось добавить матч')
    }
  }

  return (
    <div className="container">
      <h1>⚽ Football Match UI</h1>

      <div className="server-config">
        <input
          type="text"
          placeholder="Адрес сервера (например, http://localhost:8000)"
          value={serverUrl}
          onChange={(e) => setServerUrl(e.target.value)}
        />
        <button onClick={saveServer}>Сохранить и подключиться</button>
      </div>

      {error && <p className="error">{error}</p>}

      {serverUrl && (
        <>
          <h2>Добавить матч</h2>
          <form onSubmit={addMatch} className="match-form">
            <input placeholder="Хозяева" value={form.home_team} onChange={e => setForm({...form, home_team: e.target.value})} required />
            <input placeholder="Гости" value={form.away_team} onChange={e => setForm({...form, away_team: e.target.value})} required />
            <input type="number" placeholder="Голы хозяев" value={form.home_score} onChange={e => setForm({...form, home_score: +e.target.value})} required />
            <input type="number" placeholder="Голы гостей" value={form.away_score} onChange={e => setForm({...form, away_score: +e.target.value})} required />
            <button type="submit">Добавить</button>
          </form>

          <h2>Список матчей</h2>
          <ul className="match-list">
            {matches.length === 0 && <li>Матчей пока нет</li>}
            {matches.map(m => (
              <li key={m.id}>{m.home_team} {m.home_score} : {m.away_score} {m.away_team}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

export default App